"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { CloseIcon } from "@/components/ui/Icons";

export default function VisitingCardFlip({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const frontSheenRef = useRef<HTMLDivElement>(null);
  const backSheenRef = useRef<HTMLDivElement>(null);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const tiltRx = useSpring(rawRx, { stiffness: 260, damping: 24, mass: 0.45 });
  const tiltRy = useSpring(rawRy, { stiffness: 260, damping: 24, mass: 0.45 });

  const handleClose = useCallback(() => {
    setIsFlipped(false);
    rawRx.set(0);
    rawRy.set(0);
    onClose();
  }, [onClose, rawRx, rawRy]);

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [isOpen, handleClose]);

  const downloadImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const imageSrc = isFlipped
      ? "/images/visiting-card-back.png"
      : "/images/visiting-card-front.png";
    const fileName = isFlipped
      ? "MK_Garments_Visiting_Card_Back.png"
      : "MK_Garments_Visiting_Card_Front.png";
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="vc-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t("vc_title")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="vc-modal-close"
            onClick={handleClose}
            aria-label={t("vc_close")}
          >
            <CloseIcon size={18} />
          </button>

          <motion.div
            className="vc-modal-content"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="visiting-card-wrapper"
              onClick={() => setIsFlipped((v) => !v)}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const rect = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                rawRx.set((0.5 - py) * 10);
                rawRy.set((px - 0.5) * 12);
                const xPct = `${(px * 100).toFixed(1)}%`;
                const yPct = `${(py * 100).toFixed(1)}%`;
                const backXPct = `${((1 - px) * 100).toFixed(1)}%`;
                if (frontSheenRef.current) {
                  frontSheenRef.current.style.setProperty("--fx", xPct);
                  frontSheenRef.current.style.setProperty("--fy", yPct);
                  frontSheenRef.current.style.opacity = isFlipped ? "0" : "1";
                }
                if (backSheenRef.current) {
                  backSheenRef.current.style.setProperty("--fx", backXPct);
                  backSheenRef.current.style.setProperty("--fy", yPct);
                  backSheenRef.current.style.opacity = isFlipped ? "1" : "0";
                }
              }}
              onPointerLeave={() => {
                rawRx.set(0);
                rawRy.set(0);
                if (frontSheenRef.current) frontSheenRef.current.style.opacity = "0";
                if (backSheenRef.current) backSheenRef.current.style.opacity = "0";
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((v) => !v);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={t("vc_flip_aria")}
              aria-pressed={isFlipped}
            >
              <motion.div
                style={{
                  width: "100%",
                  height: "100%",
                  transformStyle: "preserve-3d",
                  rotateX: tiltRx,
                  rotateY: tiltRy,
                }}
              >
                <motion.div
                  className="visiting-card-inner"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="visiting-card-face visiting-card-front">
                    <Image
                      src="/images/visiting-card-front.png"
                      alt="Mohan Krishna Garments visiting card front"
                      fill
                      sizes="(max-width: 600px) 90vw, 480px"
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      ref={frontSheenRef}
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        opacity: 0,
                        transition: "opacity 0.28s ease",
                        background:
                          "radial-gradient(240px circle at var(--fx, 50%) var(--fy, 50%), rgba(236, 197, 114, 0.26), transparent 65%)",
                      }}
                    />
                  </div>
                  <div className="visiting-card-face visiting-card-back">
                    <Image
                      src="/images/visiting-card-back.png"
                      alt="Mohan Krishna Garments visiting card back with verified phone numbers and Vijayawada showroom address"
                      fill
                      sizes="(max-width: 600px) 90vw, 480px"
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      ref={backSheenRef}
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        opacity: 0,
                        transition: "opacity 0.28s ease",
                        background:
                          "radial-gradient(240px circle at var(--fx, 50%) var(--fy, 50%), rgba(236, 197, 114, 0.24), transparent 65%)",
                      }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Liquid-glass inline controls */}
            <div
              style={{
                marginTop: 22,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <button
                type="button"
                onClick={() => setIsFlipped((v) => !v)}
                className="mono-meta"
                style={{
                  background: "rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(14px) saturate(150%)",
                  WebkitBackdropFilter: "blur(14px) saturate(150%)",
                  border: "1px solid rgba(255, 255, 255, 0.34)",
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 8px 20px rgba(0, 0, 0, 0.16)",
                  borderRadius: 999,
                  padding: "8px 18px",
                  color: "#fff9f0",
                  cursor: "pointer",
                }}
              >
                {isFlipped ? "View Front" : "Flip to Contact"}
              </button>

              <button
                type="button"
                onClick={downloadImage}
                className="mono-meta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(14px) saturate(150%)",
                  WebkitBackdropFilter: "blur(14px) saturate(150%)",
                  border: "1px solid rgba(255, 255, 255, 0.34)",
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 8px 20px rgba(0, 0, 0, 0.16)",
                  borderRadius: 999,
                  padding: "8px 18px",
                  color: "#fff9f0",
                  cursor: "pointer",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Save Card
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

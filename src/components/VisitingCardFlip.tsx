"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { HERITAGE_EASE } from "@/lib/framer";

export default function VisitingCardFlip({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const sheenOpacity = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), { stiffness: 220, damping: 24 });
  const tiltY = useSpring(useTransform(mouseX, [0, 1], [-12, 12]), { stiffness: 220, damping: 24 });
  const sheenX = useTransform(mouseX, [0, 1], [0, 100]);
  const sheenY = useTransform(mouseY, [0, 1], [0, 100]);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(231, 198, 107, 0.28), transparent 60%)`;

  const handleClose = useCallback(() => {
    setIsFlipped(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    sheenOpacity.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    sheenOpacity.set(0);
  };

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
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <motion.div
            className="vc-modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.42, ease: HERITAGE_EASE }}
          >
            <button
              type="button"
              className="vc-modal-close"
              onClick={handleClose}
              aria-label="Close visiting card"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ width: 20, height: 20 }}
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <p className="vc-modal-label">OUR IDENTITY</p>
            <h2 className="vc-modal-title">Visiting Card</h2>

            <motion.div
              ref={tiltRef}
              className="visiting-card-wrapper"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setIsFlipped((f) => !f);
              }}
              role="button"
              tabIndex={0}
              aria-label="Flip visiting card"
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                className="visiting-card-inner"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 130, damping: 18, mass: 0.9 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="visiting-card-face visiting-card-front">
                  <Image
                    src="/images/visiting-card-front.png"
                    alt="MK Garments Visiting Card — Front"
                    fill
                    sizes="480px"
                    style={{ objectFit: "contain" }}
                    priority
                  />
                </div>

                <div className="visiting-card-face visiting-card-back">
                  <Image
                    src="/images/visiting-card-back.png"
                    alt="MK Garments Visiting Card — Back (Contact Details)"
                    fill
                    sizes="480px"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </motion.div>

              <motion.div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 10,
                  pointerEvents: "none",
                  opacity: sheenOpacity,
                  background: sheenBg,
                  zIndex: 5,
                }}
              />
            </motion.div>

            <p className="visiting-card-hint" style={{ marginBottom: "20px" }}>
              {isFlipped ? "TAP CARD TO SEE FRONT" : "TAP CARD TO FLIP"}
            </p>

            <motion.button
              type="button"
              onClick={downloadImage}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary btn-gold"
              style={{
                padding: "12px 26px",
                fontSize: "0.94rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ width: 14, height: 14 }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Card Image
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

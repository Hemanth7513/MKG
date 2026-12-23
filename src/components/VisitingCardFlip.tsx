"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, SILK_EASE, ROYAL_EASE, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export default function VisitingCardFlip({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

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
    window.dispatchEvent(new CustomEvent("mkg-scroll-lock", { detail: { locked: true } }));
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent("mkg-scroll-lock", { detail: { locked: false } }));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  useGSAP(
    () => {
      if (!isOpen || !overlayRef.current || !contentRef.current) return;
      if (prefersReducedMotion()) {
        gsap.set([overlayRef.current, contentRef.current], { opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.9, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: SILK_EASE }
      );
    },
    { dependencies: [isOpen] }
  );

  // 3D pointer perspective tilt + gold foil sheen
  useGSAP(
    () => {
      const tilt = tiltRef.current;
      const sheen = sheenRef.current;
      if (!isOpen || !tilt || prefersReducedMotion() || ScrollTrigger.isTouch) return;

      const rxTo = gsap.quickTo(tilt, "rotateX", { duration: 0.4, ease: "power3.out" });
      const ryTo = gsap.quickTo(tilt, "rotateY", { duration: 0.4, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = tilt.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rxTo(-ny * 12);
        ryTo(nx * 14);
        if (sheen) {
          sheen.style.opacity = "1";
          sheen.style.background = `radial-gradient(circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(231, 198, 107, 0.28), transparent 60%)`;
        }
      };

      const onLeave = () => {
        rxTo(0);
        ryTo(0);
        if (sheen) sheen.style.opacity = "0";
      };

      tilt.addEventListener("mousemove", onMove);
      tilt.addEventListener("mouseleave", onLeave);
      return () => {
        tilt.removeEventListener("mousemove", onMove);
        tilt.removeEventListener("mouseleave", onLeave);
      };
    },
    { dependencies: [isOpen] }
  );

  useGSAP(
    () => {
      if (!cardInnerRef.current) return;
      gsap.to(cardInnerRef.current, {
        rotateY: isFlipped ? 180 : 0,
        duration: prefersReducedMotion() ? 0.01 : 0.85,
        ease: ROYAL_EASE,
      });
    },
    { dependencies: [isFlipped, isOpen] }
  );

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

  if (!isOpen) return null;

  return (
    <div ref={overlayRef} className="vc-modal-overlay" onClick={handleClose}>
      <div
        ref={contentRef}
        className="vc-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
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

        <div
          ref={tiltRef}
          className="visiting-card-wrapper"
          onClick={() => setIsFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setIsFlipped((f) => !f);
          }}
          role="button"
          tabIndex={0}
          aria-label="Flip visiting card"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            ref={cardInnerRef}
            className="visiting-card-inner"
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
          </div>

          <div
            ref={sheenRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 14,
              pointerEvents: "none",
              opacity: 0,
              transition: "opacity 0.25s ease",
              zIndex: 5,
            }}
          />
        </div>

        <p className="visiting-card-hint" style={{ marginBottom: "20px" }}>
          {isFlipped ? "TAP CARD TO SEE FRONT" : "TAP CARD TO FLIP"}
        </p>

        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <button
            type="button"
            onClick={downloadImage}
            className="btn-primary btn-gold"
            style={{
              padding: "13px 28px",
              fontSize: "0.68rem",
              borderRadius: "100px",
              fontWeight: 800,
              letterSpacing: "1px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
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
            DOWNLOAD CARD IMAGE
          </button>
        </div>
      </div>
    </div>
  );
}

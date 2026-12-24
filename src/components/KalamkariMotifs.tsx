"use client";

import React from "react";
import Image from "next/image";

/**
 * Symmetrical Kalamkari floral filigree divider seen above & below
 * the hero headline and section headers.
 */
export function KalamkariDivider({
  width = 240,
  color = "#741c13",
  accent = "#5d6b47",
  gold = "#b98a3f",
  className,
  style,
}: {
  width?: number | string;
  color?: string;
  accent?: string;
  gold?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        width,
        maxWidth: "100%",
        height: "auto",
        display: "block",
        ...style,
      }}
    >
      {/* Left & right delicate hairlines */}
      <line x1="6" y1="14" x2="104" y2="14" stroke={gold} strokeWidth="0.9" opacity="0.7" />
      <line x1="176" y1="14" x2="274" y2="14" stroke={gold} strokeWidth="0.9" opacity="0.7" />
      <circle cx="6" cy="14" r="1.8" fill={gold} opacity="0.8" />
      <circle cx="274" cy="14" r="1.8" fill={gold} opacity="0.8" />
      <circle cx="102" cy="14" r="1.5" fill={color} opacity="0.75" />
      <circle cx="178" cy="14" r="1.5" fill={color} opacity="0.75" />

      {/* Flanking sage-olive leaves */}
      <path d="M126 14 C118 9, 111 10, 108 14 C111 18, 118 19, 126 14 Z" fill={accent} opacity="0.88" />
      <path d="M154 14 C162 9, 169 10, 172 14 C169 18, 162 19, 154 14 Z" fill={accent} opacity="0.88" />
      <path d="M132 10 C127 4, 121 3, 118 6 C122 8, 127 10, 132 10 Z" fill={accent} opacity="0.72" />
      <path d="M148 10 C153 4, 159 3, 162 6 C158 8, 153 10, 148 10 Z" fill={accent} opacity="0.72" />
      <path d="M132 18 C127 24, 121 25, 118 22 C122 20, 127 18, 132 18 Z" fill={accent} opacity="0.72" />
      <path d="M148 18 C153 24, 159 25, 162 22 C158 20, 153 18, 148 18 Z" fill={accent} opacity="0.72" />

      {/* Center terracotta blossom */}
      <path d="M140 3 C144 8, 144 12, 140 14 C136 12, 136 8, 140 3 Z" fill={color} />
      <path d="M140 25 C144 20, 144 16, 140 14 C136 16, 136 20, 140 25 Z" fill={color} />
      <path d="M128 14 C133 10, 137 10, 140 14 C137 18, 133 18, 128 14 Z" fill="#a83c2b" />
      <path d="M152 14 C147 10, 143 10, 140 14 C143 18, 147 18, 152 14 Z" fill="#a83c2b" />
      <circle cx="140" cy="14" r="2.6" fill={gold} />
      <circle cx="140" cy="14" r="1.1" fill="#fcf6e8" />

      {/* Tiny side dots */}
      <circle cx="116" cy="14" r="1" fill="#fcf6e8" />
      <circle cx="164" cy="14" r="1" fill="#fcf6e8" />
    </svg>
  );
}

/**
 * Hand-drawn Kalamkari botanical flower stem (terracotta blooms & sage-olive leaves).
 */
export function KalamkariFlowerStem({
  flip = false,
  className,
  style,
}: {
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 180 340"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        display: "block",
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Main graceful curved stems */}
      <path
        d="M84 334 C76 268, 96 204, 78 142 C68 106, 82 68, 90 42"
        stroke="#4f5c3a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M84 240 C58 214, 46 184, 44 152"
        stroke="#4f5c3a"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M82 184 C112 162, 132 134, 136 104"
        stroke="#4f5c3a"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M88 122 C60 108, 42 88, 34 68"
        stroke="#4f5c3a"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Botanical serrated sage leaves */}
      <path d="M84 296 C54 286, 36 264, 34 242 C56 248, 74 268, 84 296 Z" fill="#64724a" stroke="#3c462c" strokeWidth="1" opacity="0.92" />
      <path d="M82 290 C60 272, 46 258, 38 246" stroke="#3c462c" strokeWidth="0.8" opacity="0.7" />
      <path d="M86 274 C114 260, 132 238, 138 214 C114 222, 96 244, 86 274 Z" fill="#6e7c52" stroke="#3c462c" strokeWidth="1" opacity="0.9" />
      <path d="M88 268 C110 248, 124 234, 134 220" stroke="#3c462c" strokeWidth="0.8" opacity="0.7" />

      <path d="M78 212 C52 206, 30 198, 22 182 C44 180, 64 192, 78 212 Z" fill="#5e6b45" stroke="#3c462c" strokeWidth="0.9" opacity="0.9" />
      <path d="M86 198 C108 192, 128 182, 146 164 C122 162, 100 174, 86 198 Z" fill="#64724a" stroke="#3c462c" strokeWidth="0.9" opacity="0.88" />
      <path d="M80 156 C56 148, 42 134, 38 118 C58 122, 72 136, 80 156 Z" fill="#707f54" stroke="#3c462c" strokeWidth="0.9" opacity="0.86" />
      <path d="M86 136 C106 126, 118 112, 124 94 C104 102, 92 116, 86 136 Z" fill="#5e6b45" stroke="#3c462c" strokeWidth="0.9" opacity="0.86" />

      {/* Primary Top Kalamkari Rosette Blossom */}
      <g transform="translate(90 42)">
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
          <path
            key={deg}
            d="M0 -28 C8 -22, 10 -10, 0 -4 C-10 -10, -8 -22, 0 -28 Z"
            fill={deg % 80 === 0 ? "#8e2a1e" : "#b84a32"}
            stroke="#5a1810"
            strokeWidth="0.7"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="10" fill="#c79340" stroke="#5a1810" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="5" fill="#741c13" />
        <circle cx="0" cy="0" r="1.8" fill="#f6ead0" />
      </g>

      {/* Secondary Left Bloom */}
      <g transform="translate(44 150) scale(0.72)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M0 -26 C7 -20, 9 -9, 0 -3 C-9 -9, -7 -20, 0 -26 Z"
            fill={deg % 90 === 0 ? "#9e3123" : "#c4563a"}
            stroke="#5a1810"
            strokeWidth="0.75"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="9" fill="#c79340" stroke="#5a1810" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="4" fill="#6b1a12" />
      </g>

      {/* Secondary Right Bloom */}
      <g transform="translate(136 102) scale(0.66)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M0 -26 C7 -20, 9 -9, 0 -3 C-9 -9, -7 -20, 0 -26 Z"
            fill={deg % 90 === 0 ? "#8e2a1e" : "#bd4f35"}
            stroke="#5a1810"
            strokeWidth="0.75"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="8.5" fill="#d09f4c" stroke="#5a1810" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="3.8" fill="#6b1a12" />
      </g>

      {/* Small side bud */}
      <g transform="translate(34 68) rotate(-32)">
        <path d="M0 -14 C6 -6, 6 4, 0 8 C-6 4, -6 -6, 0 -14 Z" fill="#a83b2a" stroke="#5a1810" strokeWidth="0.7" />
        <path d="M-6 2 C-3 8, 3 8, 6 2 C3 10, -3 10, -6 2 Z" fill="#5e6b45" />
      </g>
    </svg>
  );
}

/**
 * Hand-drawn Indigo Kalamkari Block-Print Royal Elephant.
 */
export function KalamkariElephant({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 240 165"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: "block", pointerEvents: "none", ...style }}
    >
      {/* Back legs */}
      <path d="M44 108 L40 150 L60 150 L62 114 Z" fill="#1e364f" stroke="#16283c" strokeWidth="1.2" />
      <path d="M128 112 L126 150 L146 150 L148 114 Z" fill="#1e364f" stroke="#16283c" strokeWidth="1.2" />

      {/* Tail */}
      <path d="M38 78 C24 88, 22 110, 26 126" stroke="#1e364f" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M26 124 L21 138 L31 136 Z" fill="#b98a3f" />

      {/* Main regal elephant body */}
      <path
        d="M36 82 C36 46, 68 34, 114 36 C138 38, 154 44, 166 52 C180 44, 198 46, 206 60 C212 72, 208 86, 202 96 C210 108, 222 114, 228 104 C232 112, 226 124, 212 122 C196 120, 188 108, 184 96 L176 96 L176 150 L154 150 L152 114 C124 118, 92 118, 72 112 L68 150 L48 150 L46 106 C38 100, 36 92, 36 82 Z"
        fill="#26415c"
        stroke="#16283c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Ivory toenails */}
      {[49, 55, 61, 155, 161, 167].map((cx) => (
        <ellipse key={cx} cx={cx} cy="148.5" rx="2.6" ry="1.8" fill="#efe2c6" />
      ))}

      {/* Ornamental ivory tusk */}
      <path d="M196 86 C206 94, 216 92, 222 86 C214 96, 202 98, 194 92 Z" fill="#f3e7cf" stroke="#16283c" strokeWidth="0.9" />

      {/* Decorative scalloped ear */}
      <path
        d="M158 50 C142 54, 134 72, 140 88 C146 98, 164 96, 170 84 C174 72, 170 56, 158 50 Z"
        fill="#2e4e6e"
        stroke="#efe2c6"
        strokeWidth="1.1"
      />
      <path d="M154 62 C148 66, 146 76, 150 82" stroke="#c89742" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="156" cy="73" r="3" fill="#c89742" />

      {/* Eye & head jewel */}
      <circle cx="186" cy="64" r="2.2" fill="#f6ead0" />
      <circle cx="186.5" cy="64" r="1.1" fill="#16283c" />
      <path d="M174 49 C182 47, 192 50, 198 56" stroke="#c89742" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="192" cy="52" r="2" fill="#b84a32" />

      {/* Royal floral saddle cloth (Jhoole) */}
      <path
        d="M72 42 C96 36, 124 38, 140 46 L142 98 C118 106, 90 104, 68 96 Z"
        fill="#efe2c6"
        stroke="#16283c"
        strokeWidth="1.2"
      />
      <path
        d="M76 48 C96 43, 120 44, 134 51 L136 91 C116 98, 92 96, 74 89 Z"
        fill="#1e364f"
        stroke="#c89742"
        strokeWidth="1.1"
      />

      {/* Saddle floral medallion & block-print dots */}
      <g transform="translate(105 70)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-10"
            rx="4"
            ry="7"
            fill="#efe2c6"
            opacity="0.92"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#b84a32" />
        <circle cx="0" cy="0" r="2.2" fill="#c89742" />
      </g>

      {/* Saddle scallop trim */}
      {[72, 82, 92, 102, 112, 122, 132].map((x) => (
        <circle key={x} cx={x} cy="97" r="2" fill="#c89742" />
      ))}

      {/* Decorative anklets */}
      <rect x="46" y="138" width="22" height="3.5" rx="1.5" fill="#c89742" />
      <rect x="153" y="138" width="23" height="3.5" rx="1.5" fill="#c89742" />
    </svg>
  );
}

/**
 * Our bespoke generated Indigo Kalamkari Block-Print Peacock,
 * blended seamlessly onto parchment with mix-blend-mode: multiply.
 */
export function KalamkariPeacock({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "relative",
        pointerEvents: "none",
        userSelect: "none",
        mixBlendMode: "multiply",
        ...style,
      }}
    >
      <Image
        src="/images/heritage/motif-peacock.jpg"
        alt=""
        width={420}
        height={560}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

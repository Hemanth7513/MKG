"use client";

import React, { useEffect, useRef } from "react";

interface WheelPickerProps {
  values: readonly number[];
  value: number;
  onChange: (value: number) => void;
  formatLabel?: (value: number) => string;
  ariaLabel: string;
}

const ITEM_HEIGHT = 36;

/** Touch-friendly scroll-snap drum wheel picker for fast bulk quantity selection. */
export default function WheelPicker({
  values,
  value,
  onChange,
  formatLabel = (v) => String(v),
  ariaLabel,
}: WheelPickerProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const idx = values.indexOf(value);
    if (idx < 0) return;
    isProgrammaticRef.current = true;
    el.scrollTo({ top: idx * ITEM_HEIGHT, behavior: "smooth" });
    const t = window.setTimeout(() => {
      isProgrammaticRef.current = false;
    }, 240);
    return () => window.clearTimeout(t);
  }, [value, values]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleScroll = () => {
    if (isProgrammaticRef.current) return;
    if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const el = listRef.current;
      if (!el) return;
      const idx = Math.max(0, Math.min(values.length - 1, Math.round(el.scrollTop / ITEM_HEIGHT)));
      const next = values[idx];
      if (next !== undefined && next !== value) {
        onChange(next);
      }
    }, 90);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const idx = values.indexOf(value);
    if (e.key === "ArrowDown" && idx < values.length - 1) {
      e.preventDefault();
      onChange(values[idx + 1]);
    } else if (e.key === "ArrowUp" && idx > 0) {
      e.preventDefault();
      onChange(values[idx - 1]);
    }
  };

  return (
    <div
      role="listbox"
      tabIndex={0}
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      style={{
        position: "relative",
        height: ITEM_HEIGHT * 3,
        borderRadius: "var(--radius-sm)",
        background: "rgba(0, 0, 0, 0.24)",
        border: "1px solid rgba(215, 182, 101, 0.28)",
        overflow: "hidden",
      }}
    >
      {/* Center selection band */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 6,
          right: 6,
          top: ITEM_HEIGHT,
          height: ITEM_HEIGHT,
          borderTop: "1px solid rgba(215, 182, 101, 0.48)",
          borderBottom: "1px solid rgba(215, 182, 101, 0.48)",
          background: "rgba(215, 182, 101, 0.08)",
          borderRadius: 2,
          pointerEvents: "none",
        }}
      />

      <div
        ref={listRef}
        onScroll={handleScroll}
        style={{
          height: "100%",
          overflowY: "auto",
          scrollSnapType: "y mandatory",
          paddingBlock: ITEM_HEIGHT,
          scrollbarWidth: "none",
        }}
      >
        {values.map((item) => {
          const active = item === value;
          return (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => onChange(item)}
              className="tabular-nums"
              style={{
                width: "100%",
                height: ITEM_HEIGHT,
                scrollSnapAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                fontSize: active ? "0.88rem" : "0.78rem",
                fontWeight: active ? 700 : 500,
                color: active ? "var(--secondary-light)" : "rgba(253, 252, 247, 0.56)",
                transform: active ? "scale(1)" : "scale(0.92)",
                transition: "color 0.16s ease, transform 0.16s ease",
              }}
            >
              {formatLabel(item)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

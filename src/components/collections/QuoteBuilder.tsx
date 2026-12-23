"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { t } from "@/lib/i18n";
import { getCollectionById } from "@/lib/collections";
import { buildQuoteMessage, buildWhatsAppUrl, copyToClipboard } from "@/lib/whatsapp";
import { SPRING_SNAPPY } from "@/lib/motion";
import { CopyIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

export interface QuoteEntry {
  id: string;
  sets: number;
}

interface QuoteBuilderProps {
  items: readonly QuoteEntry[];
  shopName: string;
  city: string;
  onChangeShop: (val: string) => void;
  onChangeCity: (val: string) => void;
  onUpdateSets: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  lastRemoved: QuoteEntry | null;
  onUndoRemove: () => void;
}

export default function QuoteBuilder({
  items,
  shopName,
  city,
  onChangeShop,
  onChangeCity,
  onUpdateSets,
  onRemoveItem,
  onClearAll,
  lastRemoved,
  onUndoRemove,
}: QuoteBuilderProps) {
  const [expanded, setExpanded] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "ok" | "fail">("idle");

  const localizedLines = items
    .map((entry) => {
      const col = getCollectionById(entry.id);
      if (!col) return null;
      return { id: entry.id, title: t(col.titleKey), sets: entry.sets };
    })
    .filter((x): x is { id: string; title: string; sets: number } => x !== null);

  const message = buildQuoteMessage(localizedLines, shopName, city);
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    const ok = await copyToClipboard(message);
    setCopyStatus(ok ? "ok" : "fail");
    window.setTimeout(() => setCopyStatus("idle"), 2800);
  };

  const visible = items.length > 0 || Boolean(lastRemoved);

  return (
    <div className="quote-dock-layer">
      <AnimatePresence>
        {visible && (
          <motion.aside
            key="quote-dock"
            className="quote-dock"
            aria-label={t("quote_title")}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={SPRING_SNAPPY}
            style={{ padding: "12px 16px" }}
          >
            {items.length === 0 && lastRemoved ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  fontSize: "0.84rem",
                }}
              >
                <span style={{ color: "rgba(253,252,247,0.88)" }}>{t("quote_removed")}</span>
                <button
                  type="button"
                  onClick={onUndoRemove}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--secondary-light)",
                    color: "var(--secondary-light)",
                    padding: "5px 12px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {t("quote_undo")}
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--secondary-light)",
                      }}
                    >
                      {t("quote_title")}
                    </p>
                    <p className="tabular-nums" style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      {items.length === 1
                        ? t("quote_count_one")
                        : t("quote_count_many", { count: items.length })}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => !v)}
                      aria-expanded={expanded}
                      className="btn-editorial btn-outline-light btn-sm"
                    >
                      {expanded ? t("quote_hide") : t("quote_review")}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-gold-light btn-sm"
                    >
                      <WhatsAppIcon size={15} />
                      {t("quote_send")}
                    </a>
                  </div>
                </div>

                {lastRemoved && (
                  <div
                    style={{
                      marginTop: 8,
                      paddingTop: 8,
                      borderTop: "1px solid rgba(255,255,255,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "0.78rem",
                    }}
                  >
                    <span style={{ color: "rgba(253,252,247,0.8)" }}>{t("quote_removed")}</span>
                    <button
                      type="button"
                      onClick={onUndoRemove}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--secondary-light)",
                        fontWeight: 600,
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      {t("quote_undo")}
                    </button>
                  </div>
                )}

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          marginTop: 12,
                          paddingTop: 12,
                          borderTop: "1px solid rgba(255,255,255,0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                          maxHeight: "44vh",
                          overflowY: "auto",
                        }}
                      >
                        {localizedLines.map((line) => (
                          <div
                            key={line.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 8,
                              fontSize: "0.86rem",
                            }}
                          >
                            <span style={{ fontWeight: 600, minWidth: 0 }}>{line.title}</span>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                              <button
                                type="button"
                                aria-label={t("quote_decrease", { item: line.title })}
                                onClick={() => onUpdateSets(line.id, -1)}
                                style={{
                                  width: 30,
                                  height: 30,
                                  borderRadius: "var(--radius-sm)",
                                  border: "1px solid rgba(255,255,255,0.3)",
                                  background: "transparent",
                                  color: "#fdfcf7",
                                  cursor: "pointer",
                                }}
                              >
                                −
                              </button>
                              <span
                                className="tabular-nums"
                                style={{ minWidth: 56, textAlign: "center", fontSize: "0.82rem" }}
                              >
                                {line.sets} {line.sets === 1 ? t("quote_set") : t("quote_sets")}
                              </span>
                              <button
                                type="button"
                                aria-label={t("quote_increase", { item: line.title })}
                                onClick={() => onUpdateSets(line.id, 1)}
                                style={{
                                  width: 30,
                                  height: 30,
                                  borderRadius: "var(--radius-sm)",
                                  border: "1px solid rgba(255,255,255,0.3)",
                                  background: "transparent",
                                  color: "#fdfcf7",
                                  cursor: "pointer",
                                }}
                              >
                                +
                              </button>
                              <button
                                type="button"
                                aria-label={t("quote_remove", { item: line.title })}
                                onClick={() => onRemoveItem(line.id)}
                                style={{
                                  background: "transparent",
                                  border: "none",
                                  color: "rgba(253,252,247,0.7)",
                                  cursor: "pointer",
                                  padding: "4px 6px",
                                  fontSize: "0.85rem",
                                }}
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))",
                            gap: 8,
                            marginTop: 4,
                          }}
                        >
                          <input
                            type="text"
                            value={shopName}
                            onChange={(e) => onChangeShop(e.target.value)}
                            placeholder={t("quote_shop_placeholder")}
                            aria-label={t("quote_shop_placeholder")}
                            maxLength={80}
                            style={{
                              padding: "9px 11px",
                              borderRadius: "var(--radius-sm)",
                              border: "1px solid rgba(255,255,255,0.24)",
                              background: "rgba(255,255,255,0.08)",
                              color: "#fdfcf7",
                              fontSize: "1rem",
                            }}
                          />
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => onChangeCity(e.target.value)}
                            placeholder={t("quote_city_placeholder")}
                            aria-label={t("quote_city_placeholder")}
                            maxLength={80}
                            style={{
                              padding: "9px 11px",
                              borderRadius: "var(--radius-sm)",
                              border: "1px solid rgba(255,255,255,0.24)",
                              background: "rgba(255,255,255,0.08)",
                              color: "#fdfcf7",
                              fontSize: "1rem",
                            }}
                          />
                        </div>

                        {showPreview && (
                          <div
                            style={{
                              padding: "10px 12px",
                              borderRadius: "var(--radius-sm)",
                              background: "rgba(0,0,0,0.28)",
                              border: "1px solid rgba(255,255,255,0.14)",
                            }}
                          >
                            <p
                              style={{
                                fontSize: "0.64rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "var(--secondary-light)",
                                marginBottom: 4,
                              }}
                            >
                              {t("quote_preview_label")}
                            </p>
                            <pre
                              style={{
                                whiteSpace: "pre-wrap",
                                fontFamily: "var(--sans-font)",
                                fontSize: "0.78rem",
                                lineHeight: 1.55,
                                color: "rgba(253,252,247,0.9)",
                                margin: 0,
                              }}
                            >
                              {message}
                            </pre>
                          </div>
                        )}

                        {copyStatus === "fail" && (
                          <p role="alert" style={{ fontSize: "0.76rem", color: "#f6b4b4" }}>
                            {t("quote_copy_failed")}
                          </p>
                        )}

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 10,
                            paddingTop: 4,
                          }}
                        >
                          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                            <button
                              type="button"
                              onClick={() => setShowPreview((v) => !v)}
                              style={{
                                background: "none",
                                border: "none",
                                color: "rgba(253,252,247,0.82)",
                                fontSize: "0.75rem",
                                textDecoration: "underline",
                                cursor: "pointer",
                              }}
                            >
                              {showPreview ? t("quote_hide_preview") : t("quote_show_preview")}
                            </button>
                            <button
                              type="button"
                              onClick={handleCopy}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 5,
                                background: "none",
                                border: "none",
                                color: "var(--secondary-light)",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                cursor: "pointer",
                              }}
                            >
                              {copyStatus === "ok" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                              {copyStatus === "ok" ? t("quote_copied") : t("quote_copy")}
                            </button>
                          </div>

                          {confirmClear ? (
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              <span style={{ fontSize: "0.74rem", color: "#f6b4b4" }}>
                                {t("quote_confirm_clear")}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmClear(false);
                                  setExpanded(false);
                                  onClearAll();
                                }}
                                style={{
                                  background: "#9f2d2d",
                                  border: "none",
                                  color: "#fff",
                                  padding: "4px 9px",
                                  borderRadius: "var(--radius-sm)",
                                  fontSize: "0.72rem",
                                  cursor: "pointer",
                                }}
                              >
                                {t("quote_clear")}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmClear(false)}
                                style={{
                                  background: "none",
                                  border: "none",
                                  color: "rgba(253,252,247,0.72)",
                                  fontSize: "0.72rem",
                                  cursor: "pointer",
                                }}
                              >
                                {t("quote_cancel")}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmClear(true)}
                              style={{
                                background: "none",
                                border: "none",
                                color: "rgba(253,252,247,0.68)",
                                fontSize: "0.75rem",
                                cursor: "pointer",
                              }}
                            >
                              {t("quote_clear")}
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

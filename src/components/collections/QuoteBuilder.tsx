"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { t } from "@/lib/i18n";
import { getCollectionById } from "@/lib/collections";
import { buildQuoteMessage, buildWhatsAppUrl, copyToClipboard } from "@/lib/whatsapp";
import { GoldBurst, SPRING_SNAPPY } from "@/lib/motion";
import { CopyIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import BottomSheet from "@/components/ui/BottomSheet";
import QuantityStepper from "@/components/ui/QuantityStepper";
import WheelPicker from "@/components/ui/WheelPicker";
import { useToast } from "@/components/ui/Toast";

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
  onSetSets: (id: string, sets: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  lastRemoved: QuoteEntry | null;
  onUndoRemove: () => void;
}

const WHEEL_SET_VALUES = Array.from({ length: 50 }, (_, i) => i + 1);

export default function QuoteBuilder({
  items,
  shopName,
  city,
  onChangeShop,
  onChangeCity,
  onUpdateSets,
  onSetSets,
  onRemoveItem,
  onClearAll,
  lastRemoved,
  onUndoRemove,
}: QuoteBuilderProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [wheelTargetId, setWheelTargetId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "ok" | "fail">("idle");
  const [sendBurstKey, setSendBurstKey] = useState(0);
  const { showToast } = useToast();

  const localizedLines = useMemo(
    () =>
      items
        .map((entry) => {
          const col = getCollectionById(entry.id);
          if (!col) return null;
          return { id: entry.id, title: t(col.titleKey), sets: entry.sets };
        })
        .filter((x): x is { id: string; title: string; sets: number } => x !== null),
    [items]
  );

  const message = buildQuoteMessage(localizedLines, shopName, city);
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    const ok = await copyToClipboard(message);
    setCopyStatus(ok ? "ok" : "fail");
    showToast({
      message: ok ? t("quote_copied") : t("quote_copy_failed"),
      tone: ok ? "success" : "error",
    });
    window.setTimeout(() => setCopyStatus("idle"), 2800);
  };

  const countLabel =
    items.length === 1
      ? t("quote_count_one")
      : t("quote_count_many", { count: items.length });

  const visible = items.length > 0 || Boolean(lastRemoved);

  return (
    <>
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
                      {countLabel}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => setSheetOpen(true)}
                      aria-expanded={sheetOpen}
                      className="btn-editorial btn-outline-light btn-sm"
                    >
                      {t("quote_review")}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSendBurstKey((k) => k + 1)}
                      style={{ position: "relative" }}
                      className="btn-editorial btn-gold-light btn-sm"
                    >
                      <GoldBurst burstKey={sendBurstKey} />
                      <WhatsAppIcon size={15} />
                      {t("quote_send")}
                    </a>
                  </div>
                </div>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      <BottomSheet
        open={sheetOpen && items.length > 0}
        onClose={() => {
          setSheetOpen(false);
          setWheelTargetId(null);
        }}
        variant="dark"
        eyebrow={countLabel}
        title={t("quote_title")}
        footer={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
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
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {copyStatus === "ok" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                {copyStatus === "ok" ? t("quote_copied") : t("quote_copy")}
              </button>

              {confirmClear ? (
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: "0.74rem", color: "#f6b4b4" }}>
                    {t("quote_confirm_clear")}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmClear(false);
                      setSheetOpen(false);
                      setWheelTargetId(null);
                      onClearAll();
                      showToast({ message: "Quote list cleared.", tone: "info" });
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
                    fontSize: "0.76rem",
                    cursor: "pointer",
                  }}
                >
                  {t("quote_clear")}
                </button>
              )}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSendBurstKey((k) => k + 1)}
              style={{ position: "relative" }}
              className="btn-editorial btn-gold-light btn-sm"
            >
              <GoldBurst burstKey={sendBurstKey} />
              <WhatsAppIcon size={15} />
              {t("quote_send")}
            </a>
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {localizedLines.map((line) => {
            const wheelOpen = wheelTargetId === line.id;
            return (
              <div
                key={line.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    fontSize: "0.88rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontWeight: 600, minWidth: 0 }}>{line.title}</span>

                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <QuantityStepper
                      value={line.sets}
                      onDecrement={() => onUpdateSets(line.id, -1)}
                      onIncrement={() => onUpdateSets(line.id, 1)}
                      unitSingular={t("quote_set")}
                      unitPlural={t("quote_sets")}
                      decreaseLabel={t("quote_decrease", { item: line.title })}
                      increaseLabel={t("quote_increase", { item: line.title })}
                      wheelOpen={wheelOpen}
                      onToggleWheel={() =>
                        setWheelTargetId((prev) => (prev === line.id ? null : line.id))
                      }
                    />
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

                <AnimatePresence initial={false}>
                  {wheelOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ paddingTop: 4 }}>
                        <p
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "rgba(253,252,247,0.7)",
                            marginBottom: 6,
                          }}
                        >
                          Spin or tap to set quantity
                        </p>
                        <WheelPicker
                          ariaLabel={`Select sets for ${line.title}`}
                          values={WHEEL_SET_VALUES}
                          value={Math.min(50, Math.max(1, line.sets))}
                          onChange={(val) => onSetSets(line.id, val)}
                          formatLabel={(v) =>
                            `${v} ${v === 1 ? t("quote_set") : t("quote_sets")}`
                          }
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))",
              gap: 8,
              marginTop: 2,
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

          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            style={{
              alignSelf: "flex-start",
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
        </div>
      </BottomSheet>
    </>
  );
}

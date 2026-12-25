"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { RevealBlock, STORE_EASE } from "@/components/ui/MotionPrimitives";
import {
  COLLECTIONS,
  getCollectionById,
  getCollectionIndex,
  type CollectionItem,
} from "@/lib/collections";
import { buildCategoryEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { CheckIcon, ExpandIcon, WhatsAppIcon } from "@/components/ui/Icons";
import QuoteBuilder, { type QuoteEntry } from "./QuoteBuilder";
import ImageLightbox from "./ImageLightbox";

const QUOTE_STORAGE_KEY = "mkg_quote_v1";
const QUOTE_EVENT = "mkg-quote-change";

interface PersistedQuote {
  items: QuoteEntry[];
  shopName: string;
  city: string;
}

const EMPTY_QUOTE: PersistedQuote = { items: [], shopName: "", city: "" };
let cachedRaw: string | null = null;
let cachedParsed: PersistedQuote = EMPTY_QUOTE;

function subscribeQuote(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(QUOTE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(QUOTE_EVENT, handler);
  };
}

function getQuoteSnapshot(): PersistedQuote {
  if (typeof window === "undefined") return EMPTY_QUOTE;
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_QUOTE;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedQuote>;
    const validIds = new Set(COLLECTIONS.map((c) => c.id));
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (it): it is QuoteEntry =>
            typeof it?.id === "string" &&
            validIds.has(it.id) &&
            typeof it.sets === "number" &&
            Number.isFinite(it.sets) &&
            it.sets >= 1
        )
      : [];
    cachedParsed = {
      items,
      shopName: typeof parsed.shopName === "string" ? parsed.shopName : "",
      city: typeof parsed.city === "string" ? parsed.city : "",
    };
    return cachedParsed;
  } catch {
    return EMPTY_QUOTE;
  }
}

function getServerQuoteSnapshot(): PersistedQuote {
  return EMPTY_QUOTE;
}

function writeQuote(next: PersistedQuote) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(QUOTE_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(QUOTE_EVENT));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

const Showcase3D = dynamic(() => import("./Showcase3D"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: "80px 20px", textAlign: "center", color: "var(--muted)" }}>
      Loading 3D showcase…
    </div>
  ),
});

export default function CollectionsClient() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const selectedCategory = getCollectionById(categoryParam) ? categoryParam : null;

  const [viewMode, setViewMode] = useState<"grid" | "3d">("grid");
  const [lightboxItem, setLightboxItem] = useState<CollectionItem | null>(null);
  const [lastRemoved, setLastRemoved] = useState<QuoteEntry | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const quoteState = useSyncExternalStore(
    subscribeQuote,
    getQuoteSnapshot,
    getServerQuoteSnapshot
  );

  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current);
    };
  }, []);

  const selectCategory = useCallback(
    (id: string | null) => {
      const nextUrl = id ? `/collections?category=${encodeURIComponent(id)}` : "/collections";
      router.replace(nextUrl, { scroll: false });
    },
    [router]
  );

  const activeIndex = getCollectionIndex(selectedCategory);

  const handleSelect3DIndex = useCallback(
    (idx: number) => {
      const target = COLLECTIONS[idx];
      if (target) selectCategory(target.id);
    },
    [selectCategory]
  );

  const quoteIds = useMemo(
    () => new Set(quoteState.items.map((q) => q.id)),
    [quoteState.items]
  );

  const scheduleUndoClear = () => {
    if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = window.setTimeout(() => setLastRemoved(null), 5000);
  };

  const toggleQuoteItem = (item: CollectionItem) => {
    const existing = quoteState.items.find((q) => q.id === item.id);
    if (existing) {
      setLastRemoved(existing);
      scheduleUndoClear();
      writeQuote({
        ...quoteState,
        items: quoteState.items.filter((q) => q.id !== item.id),
      });
    } else {
      writeQuote({
        ...quoteState,
        items: [...quoteState.items, { id: item.id, sets: 2 }],
      });
    }
  };

  const updateSets = (id: string, delta: number) => {
    writeQuote({
      ...quoteState,
      items: quoteState.items.map((q) =>
        q.id === id ? { ...q, sets: Math.max(1, Math.min(999, q.sets + delta)) } : q
      ),
    });
  };

  const removeQuoteItem = (id: string) => {
    const existing = quoteState.items.find((q) => q.id === id);
    if (existing) {
      setLastRemoved(existing);
      scheduleUndoClear();
    }
    writeQuote({
      ...quoteState,
      items: quoteState.items.filter((q) => q.id !== id),
    });
  };

  const undoRemove = () => {
    if (!lastRemoved) return;
    if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current);
    const exists = quoteState.items.some((q) => q.id === lastRemoved.id);
    if (!exists) {
      writeQuote({ ...quoteState, items: [...quoteState.items, lastRemoved] });
    }
    setLastRemoved(null);
  };

  const clearAll = () => {
    writeQuote({ ...quoteState, items: [] });
    setLastRemoved(null);
  };

  const visibleItems = selectedCategory
    ? COLLECTIONS.filter((c) => c.id === selectedCategory)
    : COLLECTIONS;

  const lightboxIndex = lightboxItem ? getCollectionIndex(lightboxItem.id) : 0;

  return (
    <main
      style={{
        minHeight: "100vh",
        paddingTop: "clamp(36px, 5vw, 56px)",
        paddingBottom: quoteState.items.length > 0 ? 156 : 88,
      }}
    >
      {/* Header */}
      <section style={{ paddingBottom: "clamp(24px, 3.5vw, 38px)" }}>
        <div className="section-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                {t("cat_eyebrow")}
              </span>
              <h1 className="h1-hero">{t("cat_title")}</h1>
              <p
                style={{
                  marginTop: 12,
                  color: "var(--muted)",
                  fontSize: "var(--p-size)",
                  maxWidth: 560,
                }}
              >
                {t("cat_subtitle")}
              </p>
            </div>

            <div
              role="group"
              aria-label={t("view_mode_aria")}
              style={{
                display: "inline-flex",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                padding: 3,
                background: "var(--surface)",
              }}
            >
              {(["grid", "3d"] as const).map((mode) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(mode)}
                    style={{
                      border: "none",
                      borderRadius: 2,
                      padding: "9px 16px",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      background: active ? "var(--primary)" : "transparent",
                      color: active ? "#fdfcf7" : "var(--primary)",
                    }}
                  >
                    {mode === "grid" ? t("view_grid") : t("view_3d")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* URL-synced Category Filter Navigation */}
          <nav
            aria-label={t("cat_title")}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 26,
              paddingTop: 18,
              borderTop: "1px solid var(--border)",
            }}
          >
            <button
              type="button"
              onClick={() => selectCategory(null)}
              aria-pressed={selectedCategory === null}
              className={
                selectedCategory === null
                  ? "btn-editorial btn-primary-solid btn-sm"
                  : "btn-editorial btn-subtle btn-sm"
              }
            >
              All ({COLLECTIONS.length})
            </button>
            {COLLECTIONS.map((item) => {
              const active = selectedCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectCategory(item.id)}
                  aria-pressed={active}
                  className={
                    active
                      ? "btn-editorial btn-primary-solid btn-sm"
                      : "btn-editorial btn-subtle btn-sm"
                  }
                >
                  {t(item.titleKey)}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Catalogue View */}
      {viewMode === "grid" ? (
        <section>
          <div className="section-container">
            <motion.div layout className="lookbook-grid">
              <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => {
                const inQuote = quoteIds.has(item.id);
                const title = t(item.titleKey);
                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.34, ease: STORE_EASE }}
                    whileHover={{ y: -4 }}
                    className={`catalogue-card${inQuote ? " selected" : ""}`}
                  >
                    <div className="catalogue-media">
                      <Image
                        src={item.img}
                        alt={title}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="catalogue-img"
                      />
                      <span className="tag-flag">{t(item.tagKey)}</span>
                      <span className="ref-flag">
                        {t("cat_ref_label")} {item.num}
                      </span>
                      <button
                        type="button"
                        className="zoom-trigger"
                        aria-label={`${t("view_enlarge")}: ${title}`}
                        onClick={() => setLightboxItem(item)}
                      >
                        <ExpandIcon size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        gap: 12,
                      }}
                    >
                      <h2 className="h3-card">{title}</h2>

                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--muted)",
                          lineHeight: 1.6,
                          flexGrow: 1,
                        }}
                      >
                        {t(item.descKey)}
                      </p>

                      <dl
                        style={{
                          display: "grid",
                          gap: 6,
                          paddingTop: 12,
                          borderTop: "1px solid var(--border-subtle)",
                          fontSize: "0.82rem",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                          <dt style={{ color: "var(--muted)" }}>{t("cat_moq_label")}</dt>
                          <dd style={{ fontWeight: 600, color: "var(--primary)", textAlign: "right" }}>
                            {t(item.moqKey)}
                          </dd>
                        </div>
                        {item.fabricKey && (
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                            <dt style={{ color: "var(--muted)" }}>{t("cat_fabric_label")}</dt>
                            <dd style={{ fontWeight: 600, color: "var(--primary)", textAlign: "right" }}>
                              {t(item.fabricKey)}
                            </dd>
                          </div>
                        )}
                        {item.coloursKey && (
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                            <dt style={{ color: "var(--muted)" }}>{t("cat_colours_label")}</dt>
                            <dd style={{ fontWeight: 600, color: "var(--primary)", textAlign: "right" }}>
                              {t(item.coloursKey)}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <ul
                        style={{
                          listStyle: "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: 5,
                          paddingTop: 10,
                          borderTop: "1px solid var(--border-subtle)",
                          fontSize: "0.81rem",
                          color: "var(--foreground)",
                        }}
                      >
                        {item.detailKeys.map((dk) => (
                          <li key={dk} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <span
                              aria-hidden="true"
                              style={{
                                width: 5,
                                height: 5,
                                marginTop: 8,
                                transform: "rotate(45deg)",
                                background: "var(--secondary)",
                                flexShrink: 0,
                              }}
                            />
                            <span>{t(dk)}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 8,
                          marginTop: 6,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuoteItem(item)}
                          className={
                            inQuote
                              ? "btn-editorial btn-primary-solid btn-sm"
                              : "btn-editorial btn-outline btn-sm"
                          }
                        >
                          {inQuote && <CheckIcon size={13} />}
                          {inQuote ? t("cat_in_quote") : t("cat_add_quote")}
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            buildCategoryEnquiryMessage(title, item.num)
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-editorial btn-primary-solid btn-sm"
                        >
                          <WhatsAppIcon size={14} />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      ) : (
        <section>
          <Showcase3D
            items={COLLECTIONS}
            activeIndex={activeIndex}
            onSelectIndex={handleSelect3DIndex}
            quoteIds={quoteIds}
            onToggleQuote={toggleQuoteItem}
            onEnlarge={setLightboxItem}
          />
        </section>
      )}

      {/* Disclaimer */}
      <section style={{ marginTop: 40 }}>
        <div className="section-container">
          <p
            style={{
              textAlign: "center",
              fontSize: "0.8rem",
              color: "var(--muted)",
              maxWidth: 620,
              margin: "0 auto",
            }}
          >
            {t("cat_disclaimer")}
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ marginTop: 48 }}>
        <div className="section-container">
          <RevealBlock>
            <div
              className="surface-dark"
              style={{
                padding: "clamp(28px, 4vw, 48px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 8 }}>
                  {t("wholesale_tag")}
                </span>
                <h2 className="h2-section" style={{ color: "#fdfcf7" }}>
                  {t("cta_title")}
                </h2>
              </div>
              <Link href="/contact" className="btn-editorial btn-gold-light">
                {t("about_cta_primary")}
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <QuoteBuilder
        items={quoteState.items}
        shopName={quoteState.shopName}
        city={quoteState.city}
        onChangeShop={(shopName) => writeQuote({ ...quoteState, shopName })}
        onChangeCity={(city) => writeQuote({ ...quoteState, city })}
        onUpdateSets={updateSets}
        onRemoveItem={removeQuoteItem}
        onClearAll={clearAll}
        lastRemoved={lastRemoved}
        onUndoRemove={undoRemove}
      />

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onPrev={() =>
          setLightboxItem(
            COLLECTIONS[(lightboxIndex - 1 + COLLECTIONS.length) % COLLECTIONS.length]
          )
        }
        onNext={() =>
          setLightboxItem(COLLECTIONS[(lightboxIndex + 1) % COLLECTIONS.length])
        }
      />
    </main>
  );
}

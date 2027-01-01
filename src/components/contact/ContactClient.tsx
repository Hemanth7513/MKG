"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  BUSINESS,
  getContactName,
  getFormattedAddress,
  isStoreOpenIST,
  toTelHref,
} from "@/lib/business";
import { COLLECTIONS, getCollectionById } from "@/lib/collections";
import {
  buildContactEnquiryMessage,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
  copyToClipboard,
} from "@/lib/whatsapp";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import {
  GoldBurst,
  HairlineRule,
  MaskedLine,
  PopIn,
  RevealBlock,
  STORE_EASE,
} from "@/components/ui/MotionPrimitives";
import FilterChip from "@/components/ui/FilterChip";
import { useToast } from "@/components/ui/Toast";

interface FormErrors {
  shopName?: string;
  city?: string;
  categories?: string;
}

export default function ContactClient() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const validCategory = getCollectionById(categoryParam) ? categoryParam : null;

  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const [addrCopyState, setAddrCopyState] = useState<"idle" | "ok" | "fail">("idle");

  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    validCategory ? [validCategory] : []
  );
  const [syncedCategory, setSyncedCategory] = useState<string | null>(validCategory);
  if (validCategory !== syncedCategory) {
    setSyncedCategory(validCategory);
    setSelectedIds(validCategory ? [validCategory] : []);
  }
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [enquiryCopyState, setEnquiryCopyState] = useState<"idle" | "ok" | "fail">("idle");
  const [submitBurstKey, setSubmitBurstKey] = useState(0);
  const { showToast } = useToast();

  useEffect(() => {
    const update = () => setIsOpen(isStoreOpenIST());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const displayedAddress = getFormattedAddress();

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(displayedAddress);
    setAddrCopyState(ok ? "ok" : "fail");
    showToast({
      message: ok ? t("contact_copied") : t("contact_copy_failed"),
      tone: ok ? "success" : "error",
    });
    window.setTimeout(() => setAddrCopyState("idle"), 2600);
  };

  const toggleCategory = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, categories: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!shopName.trim()) next.shopName = t("contact_err_shop");
    if (!city.trim()) next.city = t("contact_err_city");
    if (selectedIds.length === 0) next.categories = t("contact_err_cats");
    return next;
  };

  const buildMessage = () => {
    const labels = selectedIds
      .map((id) => COLLECTIONS.find((c) => c.id === id))
      .filter((c): c is (typeof COLLECTIONS)[number] => Boolean(c))
      .map((c) => t(c.titleKey));

    return buildContactEnquiryMessage({
      shopName,
      city,
      categories: labels,
      notes,
    });
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    const id = nextErrors.shopName ? "shop-name" : nextErrors.city ? "shop-city" : null;
    if (id) document.getElementById(id)?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      showToast({ message: "Please complete the required shop details.", tone: "error" });
      return;
    }

    setSubmitted(true);
    setSubmitBurstKey((k) => k + 1);
    showToast({ message: t("contact_success") });
    window.open(buildWhatsAppUrl(buildMessage()), "_blank", "noopener,noreferrer");
  };

  const handleCopyEnquiry = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      showToast({ message: "Please complete the required shop details.", tone: "error" });
      return;
    }

    const ok = await copyToClipboard(buildMessage());
    setEnquiryCopyState(ok ? "ok" : "fail");
    showToast({
      message: ok ? t("contact_copied") : t("contact_copy_failed"),
      tone: ok ? "success" : "error",
    });
    window.setTimeout(() => setEnquiryCopyState("idle"), 2600);
  };

  return (
    <main style={{ paddingTop: "clamp(42px, 5.5vw, 68px)", paddingBottom: "clamp(68px, 8.5vw, 108px)" }}>
      {/* Editorial Opener */}
      <section style={{ paddingBottom: "clamp(32px, 4.5vw, 52px)" }}>
        <div className="section-container">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <MaskedLine immediate delay={0.04}>
              <p className="mono-meta" style={{ color: "var(--secondary)" }}>
                Showroom Desk · One Town, Vijayawada
              </p>
            </MaskedLine>
            <h1
              className="h1-hero"
              style={{ fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)", lineHeight: 1.0 }}
            >
              <MaskedLine immediate delay={0.1}>
                <span>{t("contact_hero_l1")}</span>
              </MaskedLine>
              <MaskedLine immediate delay={0.18}>
                <span className="text-italic-gold">{t("contact_hero_l2")}</span>
              </MaskedLine>
            </h1>
            <HairlineRule width={84} delay={0.22} style={{ marginTop: 4 }} />
          </div>
        </div>
      </section>

      <section>
        <div className="section-container">
          <div className="split-grid" style={{ gap: "clamp(24px, 4vw, 44px)", alignItems: "start" }}>
            {/* LEFT COLUMN: Signature WhatsApp Luminous Card + Open Hairline Showroom Ledger */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Luminous Border Beam WhatsApp Card */}
              <RevealBlock immediate delay={0.12} y={14}>
                <motion.a
                  href={buildWhatsAppUrl(buildGeneralEnquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: STORE_EASE }}
                  className="luminous-frame"
                  style={{
                    display: "block",
                    padding: 1.5,
                    textDecoration: "none",
                    boxShadow: "var(--shadow-md)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "22px 24px",
                      borderRadius: "calc(var(--radius-md) - 1.5px)",
                      background:
                        "linear-gradient(135deg, #240817 0%, #44122b 58%, #0f464a 100%)",
                      color: "#fff9f0",
                    }}
                  >
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "var(--radius-sm)",
                        background: "rgba(236, 197, 114, 0.16)",
                        border: "1px solid rgba(236, 197, 114, 0.35)",
                        color: "var(--secondary-light)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <WhatsAppIcon size={20} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p className="mono-meta" style={{ fontSize: "0.64rem", color: "var(--secondary-light)" }}>
                        Instant WhatsApp Desk
                      </p>
                      <p
                        className="tabular-nums"
                        style={{
                          fontFamily: "var(--display-font)",
                          fontSize: "1.42rem",
                          fontWeight: 600,
                          letterSpacing: "0.01em",
                          marginTop: 2,
                        }}
                      >
                        +91 94903 35556
                      </p>
                    </div>
                    <ArrowRightIcon size={17} />
                  </div>
                </motion.a>
              </RevealBlock>

              {/* Hairline Editorial Directory (Replaces Multiple Stacked Boxes) */}
              <RevealBlock delay={0.08} y={16}>
                <div
                  className="surface-card"
                  style={{
                    paddingInline: "clamp(20px, 3vw, 28px)",
                    paddingBlock: 8,
                  }}
                >
                  {/* Row 01: Direct Phones */}
                  <div
                    style={{
                      paddingBlock: 20,
                      borderBottom: "1px solid var(--border-subtle)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        aria-hidden="true"
                        style={{ width: 12, height: 2, background: "var(--teal)" }}
                      />
                      <p className="mono-meta" style={{ color: "var(--teal)", fontWeight: 700 }}>
                        01 · Direct Lines
                      </p>
                    </div>

                    {BUSINESS.contacts.map((person) => (
                      <div
                        key={person.name}
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <p style={{ fontWeight: 600, fontSize: "0.94rem", color: "var(--primary)" }}>
                          {getContactName(person)}
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {person.phones.map((num) => (
                            <a
                              key={num}
                              href={toTelHref(num)}
                              className="btn-editorial btn-subtle btn-sm tabular-nums"
                            >
                              {num}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Row 02: Email */}
                  <div
                    style={{
                      paddingBlock: 18,
                      borderBottom: "1px solid var(--border-subtle)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        aria-hidden="true"
                        style={{ width: 12, height: 2, background: "var(--secondary)" }}
                      />
                      <p className="mono-meta" style={{ color: "var(--secondary)", fontWeight: 700 }}>
                        02 · Correspondence
                      </p>
                    </div>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        textDecoration: "none",
                        color: "var(--primary)",
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        overflowWrap: "anywhere",
                      }}
                    >
                      <MailIcon size={15} />
                      {BUSINESS.email}
                    </a>
                  </div>

                  {/* Row 03: Address + Hours + Directions */}
                  <div
                    style={{
                      paddingBlock: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span
                          aria-hidden="true"
                          style={{ width: 12, height: 2, background: "var(--crimson)" }}
                        />
                        <p className="mono-meta" style={{ color: "var(--crimson)", fontWeight: 700 }}>
                          03 · {t("contact_address_label")}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="btn-editorial btn-subtle btn-sm"
                        style={{
                          minHeight: 34,
                          padding: "5px 12px",
                          borderColor: addrCopyState === "ok" ? "var(--secondary)" : undefined,
                          transition: "border-color 0.25s ease, background-color 0.2s ease",
                        }}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={addrCopyState}
                            initial={{ scale: 0.72, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.72, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                            style={{ display: "inline-flex" }}
                          >
                            {addrCopyState === "ok" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                          </motion.span>
                        </AnimatePresence>
                        {addrCopyState === "ok" ? t("contact_copied") : t("contact_copy")}
                      </button>
                    </div>

                    {addrCopyState === "fail" && (
                      <p role="alert" className="field-error">
                        {t("contact_copy_failed")}
                      </p>
                    )}

                    <address
                      style={{
                        fontStyle: "normal",
                        fontSize: "0.95rem",
                        lineHeight: 1.72,
                        color: "var(--foreground)",
                      }}
                    >
                      {displayedAddress}
                    </address>

                    <div
                      style={{
                        paddingTop: 12,
                        borderTop: "1px solid var(--border-subtle)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 12,
                      }}
                    >
                      <p style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--primary)" }}>
                        {BUSINESS.hours.daysEn}
                        <br />
                        <span style={{ color: "var(--muted)", fontWeight: 500 }}>
                          {BUSINESS.hours.sundayEn}
                        </span>
                      </p>
                      {isOpen !== null && (
                        <PopIn immediate>
                          <span
                            className="mono-meta"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 6,
                              padding: "5px 10px",
                              borderRadius: "var(--radius-sm)",
                              background: isOpen ? "rgba(15, 94, 99, 0.1)" : "rgba(181, 129, 36, 0.12)",
                              color: isOpen ? "var(--teal)" : "#785312",
                              fontSize: "0.66rem",
                              fontWeight: 700,
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: isOpen ? "var(--teal)" : "var(--secondary)",
                              }}
                            />
                            {isOpen ? t("contact_open_now") : t("contact_closed_now")}
                          </span>
                        </PopIn>
                      )}
                    </div>

                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-outline btn-sm"
                      style={{ alignSelf: "flex-start" }}
                    >
                      {t("contact_get_directions")}
                      <ArrowRightIcon size={14} />
                    </a>
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* RIGHT COLUMN: Editorial Map Frame + Frosted Enquiry Card */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <RevealBlock delay={0.1} y={14}>
                <div className="editorial-frame">
                  <div
                    className="editorial-frame-inner"
                    style={{ height: "clamp(240px, 32vh, 310px)" }}
                  >
                    <iframe
                      src={BUSINESS.mapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0, width: "100%", height: "100%", display: "block" }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Mohan Krishna Garments showroom location in One Town, Vijayawada"
                    />
                  </div>
                </div>
              </RevealBlock>

              <RevealBlock delay={0.14} y={16}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="surface-card"
                  style={{
                    padding: "clamp(24px, 3.5vw, 34px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    borderTop: "2px solid var(--secondary)",
                  }}
                >
                  <div>
                    <p className="mono-meta" style={{ color: "var(--secondary)", marginBottom: 6 }}>
                      Direct Message Builder
                    </p>
                    <h2
                      className="h2-section"
                      style={{ fontSize: "clamp(1.55rem, 2.6vw, 2rem)" }}
                    >
                      {t("contact_form_title")}
                    </h2>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                      gap: 14,
                    }}
                  >
                    <div className="field-group">
                      <label htmlFor="shop-name" className="field-label">
                        {t("contact_field_shop")} *
                      </label>
                      <div className="field-focus-wrap">
                        <input
                          id="shop-name"
                          name="shopName"
                          type="text"
                          autoComplete="organization"
                          className="field-input"
                          value={shopName}
                          onChange={(e) => {
                            setShopName(e.target.value);
                            setErrors((prev) => ({ ...prev, shopName: undefined }));
                          }}
                          aria-invalid={Boolean(errors.shopName)}
                          aria-describedby={errors.shopName ? "shop-name-error" : undefined}
                          maxLength={100}
                          required
                        />
                      </div>
                      <AnimatePresence>
                        {errors.shopName && (
                          <motion.p
                            id="shop-name-error"
                            role="alert"
                            className="field-error"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                          >
                            {errors.shopName}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="field-group">
                      <label htmlFor="shop-city" className="field-label">
                        {t("contact_field_city")} *
                      </label>
                      <div className="field-focus-wrap">
                        <input
                          id="shop-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          className="field-input"
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            setErrors((prev) => ({ ...prev, city: undefined }));
                          }}
                          aria-invalid={Boolean(errors.city)}
                          aria-describedby={errors.city ? "shop-city-error" : undefined}
                          maxLength={100}
                          required
                        />
                      </div>
                      <AnimatePresence>
                        {errors.city && (
                          <motion.p
                            id="shop-city-error"
                            role="alert"
                            className="field-error"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                          >
                            {errors.city}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <fieldset style={{ border: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    <legend className="field-label" style={{ marginBottom: 4 }}>
                      {t("contact_field_cats")} *
                    </legend>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {COLLECTIONS.map((col) => (
                        <FilterChip
                          key={col.id}
                          label={t(col.titleKey)}
                          active={selectedIds.includes(col.id)}
                          showCheck
                          onClick={() => toggleCategory(col.id)}
                        />
                      ))}
                    </div>
                    {errors.categories && (
                      <p role="alert" className="field-error">
                        {errors.categories}
                      </p>
                    )}
                  </fieldset>

                  <div className="field-group">
                    <label htmlFor="enquiry-notes" className="field-label">
                      {t("contact_field_notes")}
                    </label>
                    <div className="field-focus-wrap">
                      <textarea
                        id="enquiry-notes"
                        name="notes"
                        className="field-input field-textarea"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        maxLength={500}
                        rows={2}
                      />
                    </div>
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      style={{
                        padding: "10px 14px",
                        background: "rgba(15, 94, 99, 0.08)",
                        border: "1px solid rgba(15, 94, 99, 0.25)",
                        borderRadius: "var(--radius-sm)",
                        color: "var(--teal)",
                        fontSize: "0.85rem",
                      }}
                    >
                      {t("contact_success")}
                    </div>
                  )}

                  {enquiryCopyState === "fail" && (
                    <p role="alert" className="field-error">
                      {t("contact_copy_failed")}
                    </p>
                  )}

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 4 }}>
                    <button
                      type="submit"
                      style={{ position: "relative" }}
                      className="btn-editorial btn-primary-solid"
                    >
                      <GoldBurst burstKey={submitBurstKey} />
                      <WhatsAppIcon size={16} />
                      {t("contact_submit")}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyEnquiry}
                      className="btn-editorial btn-subtle"
                      style={{
                        borderColor: enquiryCopyState === "ok" ? "var(--secondary)" : undefined,
                        transition: "border-color 0.25s ease, background-color 0.2s ease",
                      }}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={enquiryCopyState}
                          initial={{ scale: 0.72, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.72, opacity: 0 }}
                          transition={{ duration: 0.16 }}
                          style={{ display: "inline-flex" }}
                        >
                          {enquiryCopyState === "ok" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                        </motion.span>
                      </AnimatePresence>
                      {enquiryCopyState === "ok" ? t("contact_copied") : t("contact_copy_enquiry")}
                    </button>
                  </div>
                </form>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

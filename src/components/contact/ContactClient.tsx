"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import {
  BUSINESS,
  getContactName,
  getFormattedAddress,
  isStoreOpenIST,
  toTelHref,
} from "@/lib/business";
import { COLLECTIONS } from "@/lib/collections";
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
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { AnimatePresence, motion } from "framer-motion";
import { RevealBlock } from "@/components/ui/MotionPrimitives";

interface FormErrors {
  shopName?: string;
  city?: string;
  phone?: string;
  categories?: string;
}

export default function ContactClient() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const [addrCopyState, setAddrCopyState] = useState<"idle" | "ok" | "fail">("idle");

  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(["3piece"]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [enquiryCopyState, setEnquiryCopyState] = useState<"idle" | "ok" | "fail">("idle");

  useEffect(() => {
    const update = () => setIsOpen(isStoreOpenIST());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const displayedAddress = getFormattedAddress();
  const hoursMain = BUSINESS.hours.daysEn;
  const hoursSun = BUSINESS.hours.sundayEn;

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(displayedAddress);
    setAddrCopyState(ok ? "ok" : "fail");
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
    if (phone.trim()) {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 12) {
        next.phone = t("contact_err_phone");
      }
    }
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
      phone,
      categories: labels,
      notes,
    });
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    const id = nextErrors.shopName
      ? "shop-name"
      : nextErrors.city
      ? "shop-city"
      : nextErrors.phone
      ? "shop-phone"
      : null;
    if (id) {
      document.getElementById(id)?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    setSubmitted(true);
    const url = buildWhatsAppUrl(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyEnquiry = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    const ok = await copyToClipboard(buildMessage());
    setEnquiryCopyState(ok ? "ok" : "fail");
    window.setTimeout(() => setEnquiryCopyState("idle"), 2600);
  };

  return (
    <main style={{ paddingTop: "clamp(38px, 5vw, 60px)", paddingBottom: "clamp(60px, 8vw, 96px)" }}>
      {/* Header */}
      <section style={{ paddingBottom: "clamp(28px, 4vw, 48px)" }}>
        <div className="section-container">
          <RevealBlock immediate y={16}>
            <span className="eyebrow" style={{ marginBottom: 12 }}>
              {t("contact_eyebrow")} • {t("wholesale_tag")}
            </span>
            <h1 className="h1-hero">
              {t("contact_hero_l1")}
              <br />
              <span className="text-italic-gold">{t("contact_hero_l2")}</span>
            </h1>
          </RevealBlock>
        </div>
      </section>

      <section>
        <div className="section-container">
          <div className="split-grid">
            {/* LEFT: Direct Contact Hierarchy + Showroom Address */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Prominent WhatsApp Action */}
              <a
                href={buildWhatsAppUrl(buildGeneralEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-dark"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "20px 22px",
                  textDecoration: "none",
                  color: "#fdfcf7",
                }}
              >
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(215, 182, 101, 0.16)",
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
                  <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--secondary-light)" }}>
                    WhatsApp
                  </p>
                  <p style={{ fontWeight: 700, fontSize: "1rem" }}>+91 94903 35556</p>
                  <p style={{ fontSize: "0.78rem", color: "rgba(253,252,247,0.74)" }}>
                    {t("hero_whatsapp")}
                  </p>
                </div>
                <ArrowRightIcon size={16} />
              </a>

              {/* Callable Proprietors / Sales Cards */}
              {BUSINESS.contacts.map((person) => (
                <div
                  key={person.name}
                  className="surface-card"
                  style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 8 }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: "var(--secondary)" }}>
                      <PhoneIcon size={17} />
                    </span>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.96rem", color: "var(--primary)" }}>
                        {getContactName(person)}
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                        {t(person.roleKey)}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 4 }}>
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

              {/* Email */}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="surface-card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "16px 20px",
                  textDecoration: "none",
                  color: "var(--foreground)",
                }}
              >
                <span style={{ color: "var(--secondary)" }}>
                  <MailIcon size={18} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>
                    Email
                  </p>
                  <p style={{ fontWeight: 600, fontSize: "0.94rem", color: "var(--primary)", overflowWrap: "anywhere" }}>
                    {BUSINESS.email}
                  </p>
                </div>
              </a>

              {/* Showroom Address & IST Hours */}
              <div
                className="surface-card"
                style={{ padding: "22px 22px", display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span className="eyebrow eyebrow-plain">{t("contact_address_label")}</span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="btn-editorial btn-subtle btn-sm"
                    style={{
                      minHeight: 34,
                      padding: "5px 11px",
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
                    fontSize: "0.94rem",
                    lineHeight: 1.72,
                    color: "var(--foreground)",
                  }}
                >
                  {displayedAddress}
                </address>

                <div
                  style={{
                    paddingTop: 14,
                    borderTop: "1px solid var(--border-subtle)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  <div>
                    <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>
                      {t("contact_hours_label")}
                    </p>
                    <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--primary)", marginTop: 3 }}>
                      {hoursMain}
                      <br />
                      {hoursSun}
                    </p>
                  </div>
                  {isOpen !== null && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "5px 10px",
                        borderRadius: "var(--radius-sm)",
                        background: isOpen ? "#e6f2ea" : "#f5efe0",
                        color: isOpen ? "var(--success)" : "#6d520e",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: isOpen ? "var(--success)" : "var(--secondary)",
                        }}
                      />
                      {isOpen ? t("contact_open_now") : t("contact_closed_now")}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    paddingTop: 14,
                    borderTop: "1px solid var(--border-subtle)",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                  }}
                >
                  <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--primary)" }}>
                    {t("contact_directions_label")}
                  </p>
                  <p>
                    <strong style={{ color: "var(--foreground)" }}>{t("contact_railway")}:</strong>{" "}
                    {BUSINESS.landmarks.railwayKm}
                  </p>
                  <p>
                    <strong style={{ color: "var(--foreground)" }}>{t("contact_bus")}:</strong>{" "}
                    {BUSINESS.landmarks.busStandKm}
                  </p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-outline btn-sm"
                    style={{ alignSelf: "flex-start", marginTop: 6 }}
                  >
                    {t("contact_get_directions")}
                    <ArrowRightIcon size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: Map + Validated Wholesale Enquiry Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  background: "var(--surface-subtle)",
                  height: "clamp(280px, 38vh, 380px)",
                }}
              >
                <iframe
                  src={BUSINESS.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mohan Krishna Garments showroom location in One Town, Vijayawada"
                />
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="surface-card"
                style={{ padding: "clamp(22px, 3.5vw, 36px)", display: "flex", flexDirection: "column", gap: 18 }}
              >
                <div>
                  <span className="eyebrow" style={{ marginBottom: 8 }}>
                    {t("contact_form_eyebrow")}
                  </span>
                  <h2 className="h2-section" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.1rem)" }}>
                    {t("contact_form_title")}
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 6 }}>
                    {t("contact_form_desc")}
                  </p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 14,
                  }}
                >
                  <div className="field-group">
                    <label htmlFor="shop-name" className="field-label">
                      {t("contact_field_shop")} *
                    </label>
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
                    {errors.shopName && (
                      <p id="shop-name-error" role="alert" className="field-error">
                        {errors.shopName}
                      </p>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="shop-city" className="field-label">
                      {t("contact_field_city")} *
                    </label>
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
                    {errors.city && (
                      <p id="shop-city-error" role="alert" className="field-error">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="shop-phone" className="field-label">
                    {t("contact_field_phone")}
                  </label>
                  <input
                    id="shop-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="field-input"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "shop-phone-error" : undefined}
                    maxLength={20}
                  />
                  {errors.phone && (
                    <p id="shop-phone-error" role="alert" className="field-error">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <fieldset style={{ border: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  <legend className="field-label" style={{ marginBottom: 4 }}>
                    {t("contact_field_cats")} *
                  </legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {COLLECTIONS.map((col) => {
                      const active = selectedIds.includes(col.id);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => toggleCategory(col.id)}
                          aria-pressed={active}
                          className={
                            active
                              ? "btn-editorial btn-primary-solid btn-sm"
                              : "btn-editorial btn-subtle btn-sm"
                          }
                        >
                          {active && <CheckIcon size={13} />}
                          {t(col.titleKey)}
                        </button>
                      );
                    })}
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
                  <textarea
                    id="enquiry-notes"
                    name="notes"
                    className="field-input field-textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={500}
                    rows={3}
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    style={{
                      padding: "10px 14px",
                      background: "#e6f2ea",
                      border: "1px solid rgba(27, 94, 52, 0.25)",
                      borderRadius: "var(--radius-sm)",
                      color: "var(--success)",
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

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button type="submit" className="btn-editorial btn-primary-solid">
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import styles from "./studio.module.css";

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;
const canSend = Boolean(serviceId && templateId && publicKey);

export default function StudioContactForm() {
  const t = useTranslations("Contact");
  const studio = useTranslations("Studio");
  const [status, setStatus] = useState("idle");

  async function send(event) {
    event.preventDefault();
    if (!canSend || status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={styles.contactForm} onSubmit={send}>
      <label>
        {studio("email")}
        <input
          name="user_email"
          type="email"
          autoComplete="email"
          placeholder={t("emailPlaceholder")}
          required
        />
      </label>
      <label>
        {t("messageLabel")}
        <textarea
          name="user_message"
          rows={5}
          placeholder={t("messagePlaceholder")}
          required
        />
      </label>
      <button
        type="submit"
        className={styles.primaryAction}
        disabled={!canSend || status === "sending"}
      >
        <Send size={16} aria-hidden="true" />{" "}
        {t(status === "sending" ? "sending" : "send")}
      </button>
      <p role="status" className={styles.formStatus}>
        {!canSend
          ? t("unavailable")
          : (status === "sent" || status === "error") && t(status)}
      </p>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo, Phone, WarningCircle } from "@phosphor-icons/react";
import { CON_MOVIMIENTO, gsap, useGSAP } from "@/lib/gsap";
import { revealSection } from "@/lib/motion";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";
import { CONTACT } from "@/content/translations";

type Field = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Campos sobre la tarjeta oscura: fondo casi blanco, sin borde y foco en el acento.
const inputClass =
  "w-full bg-[#fff6f1] px-4 py-3 text-body text-[#0b1222] focus-visible:outline-accent aria-[invalid=true]:outline aria-[invalid=true]:outline-2 aria-[invalid=true]:outline-accent";

const rowClass = "flex min-h-14 items-center gap-3 border-t border-on-accent/25 py-2";

/**
 * Contacto en una sola pantalla: a la izquierda la invitacion, el personaje saludando y las vias directas
 * (correo con boton de copiar, telefono, redes); a la derecha el formulario corto en una tarjeta oscura,
 * que es lo que mas contrasta sobre el naranja.
 */
export function Contact() {
  const { t } = useI18n();
  const f = t.contact.form;
  const root = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  // Sin programa de correo configurado, mailto no hace nada: copiar la direccion siempre sirve.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CON_MOVIMIENTO, () => revealSection(root.current!));
      return () => mm.revert();
    },
    { scope: root },
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(["name", "email", "phone", "message"].map((k) => [k, String(data.get(k) ?? "").trim()])) as Record<Field, string>;

    const next: Errors = {};
    (Object.keys(values) as Field[]).forEach((k) => {
      if (!values[k] && k !== "phone") next[k] = f.required;
    });
    if (!next.email && !EMAIL_RE.test(values.email)) next.email = f.invalidEmail;
    setErrors(next);
    if (Object.keys(next).length) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      formRef.current?.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const error = (name: Field) =>
    errors[name] && (
      <p id={`c-${name}-err`} className="text-small font-semibold">
        {errors[name]}
      </p>
    );

  const field = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={`c-${name}`} className="text-small font-semibold">
        {label}
      </label>
      <input
        id={`c-${name}`}
        name={name}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `c-${name}-err` : undefined}
        className={inputClass}
        {...props}
      />
      {error(name)}
    </div>
  );

  return (
    <section id="contact" ref={root} className="scroll-mt-16 bg-accent px-5 py-20 text-on-accent md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <Head lines={[t.contact.head]} className="text-heading" />
          <div data-reveal className="flex items-center gap-5">
            <Image
              src="/scenes/wave.webp"
              alt={t.pictures.wave.alt}
              width={1100}
              height={1366}
              sizes="128px"
              className="size-24 shrink-0 rounded-full bg-field object-cover object-[50%_35%] md:size-32"
            />
            <p className="max-w-[28ch] text-lead">{t.contact.lead}</p>
          </div>

          <ul data-reveal className="text-body font-semibold">
            <li className={`${rowClass} flex-wrap justify-between`}>
              <a href={`mailto:${CONTACT.email}`} className="link-draw inline-flex min-w-0 items-center gap-3 break-all">
                <EnvelopeSimple size={22} className="shrink-0" aria-hidden="true" /> {CONTACT.email}
              </a>
              <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 border-2 border-on-accent px-3 text-small transition-colors hover:bg-on-accent hover:text-accent">
                {copied ? <CheckCircle size={18} weight="fill" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
            </li>
            <li className={rowClass}>
              <a href={CONTACT.phoneHref} className="link-draw inline-flex items-center gap-3">
                <Phone size={22} aria-hidden="true" /> {CONTACT.phone}
              </a>
            </li>
            <li className={`${rowClass} gap-8`}>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener" className="link-draw inline-flex items-center gap-3">
                <LinkedinLogo size={22} aria-hidden="true" /> LinkedIn
              </a>
              <a href={CONTACT.github} target="_blank" rel="noreferrer noopener" className="link-draw inline-flex items-center gap-3">
                <GithubLogo size={22} aria-hidden="true" /> GitHub
              </a>
            </li>
          </ul>
          <p data-reveal className="text-small">
            {t.contact.basedValue} · {t.contact.hoursValue}
          </p>
        </div>

        <div data-reveal className="self-start bg-field p-6 text-field-ink md:p-10">
          <h3 className="text-lead font-semibold">{t.contact.formHead}</h3>
          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">{field("name", f.name, { autoComplete: "name", maxLength: 100 })}</div>
            {field("email", f.email, { type: "email", autoComplete: "email", maxLength: 150, inputMode: "email" })}
            {field("phone", f.phone, { type: "tel", autoComplete: "tel", maxLength: 30, inputMode: "tel" })}

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="c-message" className="text-small font-semibold">
                {f.message}
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={5}
                maxLength={4000}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "c-message-err" : undefined}
                className={`${inputClass} resize-y`}
              />
              {error("message")}
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={status === "sending"} className="btn w-full sm:w-auto">
                {status === "sending" ? f.sending : f.send}
              </button>
              <p role="status" aria-live="polite" className="flex items-center gap-2 text-body font-semibold">
                {status === "success" && (
                  <>
                    <CheckCircle size={22} weight="fill" aria-hidden="true" />
                    <span>{f.success}</span>
                  </>
                )}
                {status === "error" && (
                  <>
                    <WarningCircle size={22} weight="fill" aria-hidden="true" />
                    <span>{f.error}</span>
                  </>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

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

// Campos sobre la tarjeta oscura: fondo calido, esquinas suaves y foco en el acento.
const inputClass =
  "w-full rounded-[1.75rem] bg-[#fff6f1] px-6 py-3.5 text-body text-[#0b1222] placeholder:text-[#0b1222]/55 focus-visible:outline-accent aria-[invalid=true]:outline aria-[invalid=true]:outline-2 aria-[invalid=true]:outline-accent";

const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-on-accent/30 px-4 text-small font-semibold transition-colors hover:border-on-accent hover:bg-on-accent hover:text-accent";

/**
 * Contacto como una conversacion: el personaje saluda con un globo de dialogo, el formulario pregunta en
 * lenguaje natural y deja elegir el tema, y las vias directas quedan como botones debajo del saludo.
 */
export function Contact() {
  const { t } = useI18n();
  const f = t.contact.form;
  const root = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(0);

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
        // El tema elegido viaja al principio del mensaje.
        body: JSON.stringify({ ...values, message: `${t.contact.topic}: ${t.contact.topics[topic].label}\n\n${values.message}` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      formRef.current?.reset();
      setTopic(0);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const error = (name: Field) =>
    errors[name] && (
      <p id={`c-${name}-err`} className="pl-6 text-small font-semibold">
        {errors[name]}
      </p>
    );

  const field = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={`c-${name}`} className="pl-6 text-small font-semibold">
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

          <div data-reveal className="relative">
            <Image
              src="/scenes/wave.webp"
              alt={t.pictures.wave.alt}
              width={1100}
              height={1366}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] w-full rounded-3xl bg-field object-cover object-[50%_30%] sm:aspect-[4/3] lg:aspect-[16/10]"
            />
            <p className="absolute inset-x-4 bottom-4 max-w-[30ch] rounded-2xl rounded-bl-sm bg-white px-5 py-4 text-body font-semibold text-[#0b1222] sm:right-auto">
              {t.contact.lead}
            </p>
          </div>

          <div data-reveal className="flex flex-col gap-3">
            <p className="text-body font-semibold">{t.contact.direct}</p>
            <ul className="flex flex-wrap gap-3">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${linkClass} break-all`}>
                  <EnvelopeSimple size={18} className="shrink-0" aria-hidden="true" /> {CONTACT.email}
                </a>
              </li>
              <li>
                <button type="button" onClick={copyEmail} className={linkClass}>
                  {copied ? <CheckCircle size={18} weight="fill" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className={linkClass}>
                  <Phone size={18} aria-hidden="true" /> {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <LinkedinLogo size={18} aria-hidden="true" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={CONTACT.github} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <GithubLogo size={18} aria-hidden="true" /> GitHub
                </a>
              </li>
            </ul>
            <p className="text-small">
              {t.contact.basedValue} · {t.contact.hoursValue}
            </p>
          </div>
        </div>

        <div data-reveal className="self-center rounded-[2.5rem] bg-field p-6 text-field-ink md:p-10">
          {/* Encabezado como el de un chat: quien responde y la pregunta. */}
          <div className="flex items-center gap-4">
            <Image
              src="/scenes/wave.webp"
              alt=""
              width={1100}
              height={1366}
              sizes="64px"
              className="size-16 shrink-0 rounded-full bg-field-2 object-cover object-[50%_35%]"
            />
            <div>
              <h3 className="text-lead font-semibold">{t.contact.formHead}</h3>
              <p className="text-small text-field-muted">{t.contact.note}</p>
            </div>
          </div>
          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
            <fieldset className="flex flex-wrap gap-2 sm:col-span-2">
              <legend className="sr-only">{t.contact.topic}</legend>
              {t.contact.topics.map((o, i) => (
                <label key={i} className="cursor-pointer">
                  <input type="radio" name="topic" checked={topic === i} onChange={() => setTopic(i)} className="peer sr-only" />
                  <span className="inline-flex min-h-11 items-center rounded-full border-2 border-field-muted/40 px-4 text-small font-semibold transition-colors hover:border-accent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-field-ink">
                    {o.label}
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="sm:col-span-2">{field("name", f.name, { autoComplete: "name", maxLength: 100 })}</div>
            <div className="sm:col-span-2">{field("email", f.email, { type: "email", autoComplete: "email", maxLength: 150, inputMode: "email" })}</div>
            <div className="sm:col-span-2">{field("phone", f.phone, { type: "tel", autoComplete: "tel", maxLength: 30, inputMode: "tel" })}</div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="c-message" className="pl-6 text-small font-semibold">
                {f.message}
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                maxLength={3900}
                placeholder={t.contact.topics[topic].hint}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "c-message-err" : undefined}
                className={`${inputClass} resize-none`}
              />
              {error("message")}
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="btn min-h-14 w-full rounded-full">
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

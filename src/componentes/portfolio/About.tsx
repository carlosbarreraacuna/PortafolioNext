"use client";

import { useRef } from "react";
import { CON_MOVIMIENTO, gsap, useGSAP } from "@/lib/gsap";
import { revealSection, scrollToId } from "@/lib/motion";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";

/**
 * Sobre mi para escanear: una frase de presentacion, dos cifras, tres bloques cortos con titulo y una
 * sola accion. El naranja queda para las cifras y el boton.
 */
export function About() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CON_MOVIMIENTO, () => revealSection(root.current!));
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="scroll-mt-16 px-5 py-24 md:px-8 md:py-40">
      <Head lines={t.about.head} className="text-heading text-ink" />

      <p data-reveal className="mt-10 max-w-[34ch] text-lead font-semibold text-ink md:mt-14">
        {t.about.intro}
      </p>

      <dl data-reveal className="mt-10 flex flex-wrap gap-x-14 gap-y-6 md:mt-12">
        {t.about.facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse gap-1">
            <dt className="text-small text-muted">{f.label}</dt>
            <dd className="font-display text-heading tabular-nums text-accent-text">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-x-10 md:mt-20 md:grid-cols-3">
        {t.about.blocks.map((b) => (
          <div key={b.title} data-reveal className="border-t border-line py-8">
            <h3 className="text-xl font-semibold text-ink">{b.title}</h3>
            <p className="mt-3 max-w-[44ch] text-body text-muted">{b.text}</p>
            {"tags" in b && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {b.tags?.map((tag) => (
                  <li key={tag} className="bg-surface px-3 py-1 text-small font-semibold text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <a
        data-reveal
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("contact");
        }}
        className="btn mt-6"
      >
        {t.about.close}
      </a>
    </section>
  );
}

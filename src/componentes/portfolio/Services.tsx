"use client";

import { useRef } from "react";
import { CON_MOVIMIENTO, gsap, useGSAP } from "@/lib/gsap";
import { revealSection, scrollToId } from "@/lib/motion";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";

/**
 * Servicios para escanear: titular, una frase con la accion y los cuatro frentes en una rejilla de dos
 * por dos, cada uno con titulo, descripcion y sus tecnologias. Las cifras viven solo en "Sobre mi".
 */
export function Services() {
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
    <section id="skills" ref={root} className="scroll-mt-16 bg-surface px-5 py-20 md:px-8 md:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Head lines={t.services.head} className="text-heading text-ink" />
        <div data-reveal className="flex flex-col items-start gap-5 lg:max-w-[44ch]">
          <p className="text-body text-ink">{t.services.text}</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contact");
            }}
            className="btn"
          >
            {t.services.cta}
          </a>
        </div>
      </div>

      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
        {t.services.rows.map((r) => (
          <li key={r.t} data-reveal className="flex flex-col gap-4 bg-canvas p-6 md:p-10">
            <h3 className="text-lead font-semibold text-ink">{r.t}</h3>
            <p className="max-w-[52ch] text-body text-muted">{r.d}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-2">
              {r.items.map((it) => (
                <li key={it} className="bg-surface px-3 py-1 text-small font-semibold text-ink">
                  {it}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { CON_MOVIMIENTO, gsap, useGSAP } from "@/lib/gsap";
import { revealSection } from "@/lib/motion";
import { TOOL_LOGOS } from "@/content/translations";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";

/**
 * El stack agrupado por categoria: el nombre del grupo a la izquierda y sus herramientas como etiquetas,
 * con logo las que lo tienen. Se busca una tecnologia mirando su grupo, sin leer la lista entera.
 */
export function Stack() {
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
    <section id="stack" ref={root} className="scroll-mt-16 bg-field px-5 py-24 text-field-ink md:px-8 md:py-32">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Head lines={t.stack.head} className="text-heading" />
        <p data-reveal className="max-w-[40ch] text-body text-field-muted">
          {t.stack.text}
        </p>
      </div>

      <div className="mt-12 md:mt-16">
        {t.stack.groups.map((g) => (
          <div key={g.title} data-reveal className="grid gap-4 border-t border-field-muted/25 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10">
            <h3 className="text-xl font-semibold">{g.title}</h3>
            <ul className="flex flex-wrap gap-3">
              {g.tools.map((name) => (
                <li key={name} className="flex min-h-11 items-center gap-2.5 bg-field-2 px-4 text-body font-semibold">
                  {TOOL_LOGOS[name] && (
                    <img
                      src={`/habilidades/${TOOL_LOGOS[name]}.svg`}
                      alt=""
                      aria-hidden="true"
                      className={`size-5 object-contain ${TOOL_LOGOS[name] === "next-js" ? "invert" : ""}`}
                    />
                  )}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

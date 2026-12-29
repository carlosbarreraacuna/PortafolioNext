"use client";

import { useRef } from "react";
import { CON_MOVIMIENTO, gsap, useGSAP } from "@/lib/gsap";
import { revealSection } from "@/lib/motion";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";

/**
 * Trayectoria en dos columnas: periodo y empresa a la izquierda para ubicarse de un vistazo; cargo y
 * logros en una sola columna de lectura a la derecha. Una linea separa cada puesto. La formacion es el
 * segundo bloque y usa la misma rejilla.
 */
export function Career() {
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

  // Misma rejilla en trabajos y formacion: a la izquierda cuando y donde, a la derecha que.
  const row = "grid border-t border-line md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-x-10";

  return (
    <section id="career" ref={root} className="scroll-mt-16 px-5 pb-20 pt-24 md:px-8 md:pb-32 md:pt-40">
      <Head lines={t.career.head} className="text-heading text-ink" />

      <ol className="mt-12 md:mt-16">
        {t.career.jobs.map((j) => (
          <li key={j.role + j.period} data-reveal className={`${row} gap-y-4 py-10 md:py-12`}>
            {/* En el DOM el cargo va primero; en pantalla el periodo y la empresa abren la fila. */}
            <div className="md:col-start-2 md:row-start-1">
              <h3 className="text-lead font-semibold text-ink">{j.role}</h3>
              <ul className="mt-5 flex max-w-[68ch] list-disc flex-col gap-3 pl-5 text-body text-ink marker:text-accent-text">
                {j.bullets.map((b) => (
                  <li key={b} className="pl-1">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-first md:col-start-1 md:row-start-1">
              <p className="font-semibold tabular-nums text-accent-text">{j.period}</p>
              <p className="mt-1 text-xl text-muted">{j.org}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 data-reveal className="display-head mt-16 text-4xl text-ink md:mt-24">
        {t.career.eduHead}
      </h3>
      <ul className="mt-6">
        {t.career.edu.map((e) => (
          <li key={e.b} data-reveal className={`${row} gap-y-1 py-4`}>
            <span className="tabular-nums text-muted">{e.y}</span>
            <p>
              <span className="font-semibold text-ink">{e.b}</span>
              <span className="block text-muted">{e.s}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

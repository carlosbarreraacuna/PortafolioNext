"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CON_MOVIMIENTO, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { revealSection } from "@/lib/motion";
import { useI18n } from "./I18nProvider";
import { Head } from "./Section";

// El escenario fijo solo existe con pantalla ancha y movimiento permitido; si no, los proyectos se apilan.
const CON_ESCENARIO = `${CON_MOVIMIENTO} and (min-width: 1024px)`;

/**
 * Un proyecto por pantalla. En escritorio la seccion se fija: a la izquierda el proyecto actual en grande
 * (nombre, que hace, con que) y un indice pequeno; a la derecha la captura completa, sin recortes. El
 * scroll solo elige el proyecto y se ajusta solo al mas cercano; el cambio de texto e imagen va junto y
 * tiene duracion propia, asi nunca queda una transicion a medias.
 */
export function Work() {
  const { t } = useI18n();
  const items = t.work.items;
  const root = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [staged, setStaged] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia(CON_ESCENARIO);
    const sync = () => setStaged(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CON_MOVIMIENTO, () => revealSection(root.current!));

      if (staged) {
        const last = items.length - 1;
        stRef.current = ScrollTrigger.create({
          trigger: ".work-stage",
          start: "top top",
          end: () => `+=${last * window.innerHeight * 0.7}`,
          pin: true,
          snap: { snapTo: 1 / last, duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: "power2.inOut" },
          onUpdate: (self) => setCurrent(Math.round(self.progress * last)),
        });
      }

      return () => {
        stRef.current = null;
        mm.revert();
      };
    },
    { scope: root, dependencies: [staged, items.length], revertOnUpdate: true },
  );

  // Ir a un proyecto desde el indice: se desplaza hasta su pantalla dentro del tramo fijado.
  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + ((st.end - st.start) * i) / (items.length - 1);
    gsap.to(window, { scrollTo: { y }, duration: 0.9, ease: "power3.inOut" });
  };

  // Lo que no es el proyecto actual sale rapido; lo nuevo entra despues, para que no se mezclen.
  const swap = (on: boolean) =>
    `transition-[opacity,translate,visibility] ease-out ${on ? "visible translate-y-0 opacity-100 delay-200 duration-500" : "invisible translate-y-6 opacity-0 duration-200"}`;

  return (
    <section id="work" ref={root} className="scroll-mt-16">
      {staged ? (
        <div className="work-stage grid h-[100svh] grid-cols-[36fr_64fr] overflow-clip">
          <div className="flex min-h-0 flex-col justify-between gap-6 px-8 pb-6 pt-24">
            <Head lines={[t.work.head.join(" ")]} className="text-lead text-muted" />

            <div aria-live="polite" className="grid">
              {items.map((it, i) => (
                <div key={it.name} className={`col-start-1 row-start-1 flex flex-col gap-4 self-center ${swap(i === current)}`}>
                  <p className="text-small font-semibold text-accent-text">
                    {it.where}, {it.year}
                  </p>
                  <h3 className="display-head text-[length:min(4.4vw,8svh,4.25rem)] leading-[0.95] text-ink">{it.title}</h3>
                  <p className="max-w-[40ch] text-body text-ink">{it.text}</p>
                  <p className="text-small text-muted">{it.tags.join(", ")}</p>
                </div>
              ))}
            </div>

            <ul className="grid grid-cols-2 gap-x-4">
              {items.map((it, i) => (
                <li key={it.name}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === current ? "true" : undefined}
                    className={`flex min-h-11 w-full items-center gap-3 text-left text-small transition-colors duration-300 ${i === current ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
                  >
                    <span aria-hidden className={`h-2 shrink-0 bg-accent transition-[width] duration-300 ${i === current ? "w-8" : "w-2 opacity-40"}`} />
                    {it.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative bg-field">
            {items.map((it, i) => (
              <div key={it.name} className={`absolute inset-0 flex items-center justify-center px-8 pb-8 pt-24 ${swap(i === current)}`}>
                <Image
                  src={it.image}
                  alt={it.alt}
                  width={it.w}
                  height={it.h}
                  sizes="64vw"
                  loading="eager"
                  className="h-auto max-h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-5 py-24 md:px-8 md:py-32">
          <Head lines={t.work.head} className="text-heading text-ink" />
          <ul className="mt-12 flex flex-col gap-20 md:mt-16">
            {items.map((it) => (
              <li key={it.name} data-reveal className="grid gap-6 md:grid-cols-12 md:gap-8">
                <div className="aspect-[16/10] overflow-clip bg-field md:col-span-7">
                  <Image
                    src={it.image}
                    alt={it.alt}
                    width={it.w}
                    height={it.h}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="size-full object-cover object-left-top"
                  />
                </div>
                <div className="flex flex-col gap-3 md:col-span-5">
                  <h3 className="text-lead font-semibold text-ink">{it.title}</h3>
                  <p className="-mt-1 text-small font-semibold text-accent-text">
                    {it.where}, {it.year}
                  </p>
                  <p className="text-body text-ink">{it.text}</p>
                  <p className="text-small text-muted">{it.tags.join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

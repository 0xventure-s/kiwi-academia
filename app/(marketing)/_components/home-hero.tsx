"use client";

import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import styles from "../home.module.css";

const navigation = [
  ["Soluciones", "#soluciones"],
  ["Cómo trabajamos", "#enfoque"],
  ["Otros sistemas", "#sistemas"],
  ["Preguntas frecuentes", "#preguntas"],
];

const slides = [
  {
    image: "/kiwi/agentes.webp",
    label: "Agentes de IA",
    title: ["Agentes de IA", "que trabajan", "con tu equipo."],
    text: "Automatizamos la atención y el seguimiento de clientes para que tu equipo tenga más tiempo para vender y asesorar.",
  },
  {
    image: "/kiwi/ventas.webp",
    label: "Ventas",
    title: ["Más tiempo", "para cerrar", "cada venta."],
    text: "La IA identifica qué busca cada cliente y cuánto quiere invertir. Tu asesor recibe los datos para preparar una propuesta.",
  },
  {
    image: "/kiwi/soporte.webp",
    label: "Atención",
    title: ["Atención al", "cliente con", "apoyo de IA."],
    text: "El agente responde las consultas frecuentes y pasa los casos especiales a tu equipo con el historial de la conversación.",
  },
];

export function HomeHero({ contact }: { contact: string }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[current];

  function move(step: number) {
    setCurrent((index) => (index + step + slides.length) % slides.length);
  }

  return (
    <section className={styles.hero} aria-label="Servicios de Kiwi Hub" aria-roledescription="carrusel">
      {slides.map(({ image }, index) => (
        <Image
          key={image}
          src={image}
          alt=""
          fill
          unoptimized
          priority={index === 0}
          className={styles.scene}
          data-active={index === current}
        />
      ))}
      <div className={styles.shade} />
      <div className={styles.heroInner}>
        <header
          className={styles.header}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              trigger.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
        >
          <a href="#top" aria-label="Kiwi Hub" onClick={() => { setCurrent(0); setOpen(false); }}>
            <Image src="/kiwi/marca.webp" alt="Kiwi Hub" width={510} height={114} className={styles.logo} priority unoptimized />
          </a>
          <a className={styles.headerCta} href="#contacto" onClick={() => setOpen(false)}>
            Hablemos <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            ref={trigger}
            aria-expanded={open}
            aria-controls="navegacion"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen(!open)}
            className={styles.menu}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="navegacion" data-open={open} aria-label="Principal">
            {navigation.map(([label, url]) => (
              <a href={url} key={url} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </nav>
        </header>

        <div
          className={styles.heroBody}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!touch.current) return;
            const dx = changedTouches[0].clientX - touch.current.x;
            const dy = changedTouches[0].clientY - touch.current.y;
            if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 2)) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <div aria-live="polite" aria-atomic="true">
            <div key={slide.label} className={styles.copy}>
              <h1>
                <span>{slide.title[0]}</span>{" "}
                <span>{slide.title[1]}</span>{" "}
                <em>{slide.title[2]}</em>
              </h1>
              <p>{slide.text}</p>
            </div>
          </div>
          <div className={styles.heroActions}>
            <a className={styles.button} href={contact} target={contact.startsWith("https") ? "_blank" : undefined} rel="noreferrer">
              Hablar con un asesor <ArrowUpRight size={19} />
            </a>
            <a href="#soluciones" className={styles.explore}>
              Ver soluciones <ArrowDown size={17} />
            </a>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.selector}>
            {slides.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === current}
                onClick={() => setCurrent(index)}
              >
                <span>0{index + 1}</span> {label}
              </button>
            ))}
          </div>
          <div className={styles.arrows}>
            <button type="button" aria-label="Servicio anterior" onClick={() => move(-1)}><ArrowLeft size={21} /></button>
            <button type="button" aria-label="Servicio siguiente" onClick={() => move(1)}><ArrowRight size={21} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

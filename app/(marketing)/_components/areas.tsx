"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useState } from "react";

import styles from "../home.module.css";

const areas = [
  {
    title: "Ventas",
    image: "/kiwi/asesor.webp",
    description: "El agente reúne los requisitos de compra, identifica las oportunidades prioritarias y avisa al vendedor cuándo retomar el contacto.",
  },
  {
    title: "Atención",
    image: "/kiwi/atencion.webp",
    description: "Responde dudas sobre productos, precios y políticas de cambio. Si el cliente necesita ayuda personal, el asesor recibe la conversación completa.",
  },
  {
    title: "Operaciones",
    image: "/kiwi/comercio.webp",
    description: "Consulta el estado de cada pedido en tu sistema, detecta entregas pendientes y avisa al responsable para que resuelva la demora.",
  },
];

export function Areas() {
  const [selected, setSelected] = useState(0);
  const move = (step: number) => {
    setSelected((current) => (current + step + areas.length) % areas.length);
  };

  return (
    <section id="soluciones" className={styles.block} aria-labelledby="areas-title">
      <div className={styles.sectionHead} data-reveal>
        <h2 id="areas-title">Un agente de IA para <em>cada área.</em></h2>
        <div className={styles.arrows}>
          <button type="button" onClick={() => move(-1)} aria-label="Área anterior"><ArrowLeft /></button>
          <button type="button" onClick={() => move(1)} aria-label="Área siguiente"><ArrowRight /></button>
        </div>
      </div>
      <div className={styles.areas}>
        {areas.map(({ title, image, description }, index) => (
          <button
            className={styles.area}
            key={title}
            type="button"
            aria-pressed={selected === index}
            aria-label={title}
            aria-describedby={`area-${index}`}
            onClick={() => setSelected(index)}
            data-reveal
          >
            <Image src={image} alt="" fill unoptimized />
            <span className={styles.areaPlus}><Plus /></span>
            <span className={styles.areaContent}>
              <span className={styles.areaTitle}>{title}</span>
              <span className={styles.areaDetails} id={`area-${index}`}>{description}</span>
            </span>
          </button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">{areas[selected].title}. {areas[selected].description}</span>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, CalendarDays, ChefHat, Plus, Check } from "lucide-react";

import { absoluteUrl, siteConfig } from "@/lib/site-config";

import { Areas } from "./_components/areas";
import { ScrollMotion } from "./_components/scroll-motion";
import { AgentMotion } from "./_components/agent-motion";
import { HomeHero } from "./_components/home-hero";
import styles from "./home.module.css";

const homeTitle = "Agentes de IA para empresas";
const homeDescription =
  "Implementamos agentes de IA para atender consultas, dar seguimiento a ventas y coordinar entregas. Tu equipo decide qué automatizar y cuándo intervenir.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${homeTitle} | ${siteConfig.name}`,
    description: homeDescription,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${homeTitle} | ${siteConfig.name}`,
    description: homeDescription,
    images: [{ url: siteConfig.ogImage, alt: siteConfig.ogImageAlt }],
  },
};

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const webpageId = `${siteConfig.url}/#webpage`;

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
      description: homeDescription,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.logo),
        width: 510,
        height: 96,
      },
      image: absoluteUrl(siteConfig.ogImage),
      ...(siteConfig.contactPhone
        ? {
            contactPoint: {
              "@type": "ContactPoint",
              telephone: siteConfig.contactPhone,
              contactType: "sales",
              availableLanguage: "es",
            },
          }
        : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Soluciones digitales",
        itemListElement: siteConfig.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: { "@id": organizationId },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: homeDescription,
      inLanguage: siteConfig.language,
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: siteConfig.url,
      name: `${homeTitle} | ${siteConfig.name}`,
      description: homeDescription,
      inLanguage: siteConfig.language,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
      },
    },
  ],
};

const steps = [
  ["Elegimos una tarea", "Revisamos con tu equipo qué consultas se repiten, dónde hay demoras y cómo medir la mejora."],
  ["Conectamos la información", "Configuramos el acceso al catálogo, las políticas comerciales y los datos que necesita el agente."],
  ["Probamos con tu equipo", "Tus asesores revisan las respuestas y comprueban que las excepciones lleguen a la persona indicada."],
  ["Activamos el agente", "Revisamos los primeros casos con tu equipo y ajustamos las respuestas según las consultas recibidas."],
];

const products = [
  {
    title: "Turnos",
    icon: CalendarDays,
    image: "/kiwi/turnos.webp",
    copy: "Agenda por profesional, reservas en línea y recordatorios para tus clientes.",
  },
  {
    title: "Comandas",
    icon: ChefHat,
    image: "/kiwi/comandas.webp",
    copy: "Pedidos por mesa, indicaciones para cocina y avisos al salón cuando un plato está listo.",
  },
];

const questions = [
  ["¿Cuánto cuesta implementar un agente de IA?", "El precio depende del volumen de consultas, las tareas y los sistemas que haya que conectar. Te cotizamos por separado la puesta en marcha y la operación mensual."],
  ["¿Puedo empezar con una sola tarea?", "Sí. Por ejemplo, podemos empezar por las consultas sobre envíos. Después de revisar los resultados con tu equipo, decides si quieres sumar otras tareas."],
  ["¿Puedo seguir usando mis herramientas actuales?", "Revisamos cómo se conecta tu tienda, CRM o sistema de gestión. Antes de contratar sabrás qué datos puede consultar el agente y qué integraciones adicionales necesitas."],
  ["¿El cliente puede pedir hablar con una persona?", "Sí. El agente deriva la conversación al equipo que corresponda y comparte el historial para que el cliente no tenga que repetir su consulta."],
  ["¿Cuánto tarda la puesta en marcha?", "Depende de las integraciones y de la información disponible. La propuesta incluye las fechas de configuración, pruebas con tu equipo y activación."],
];

const salesUrl = (message: string) => siteConfig.contactPhone
  ? `https://wa.me/${siteConfig.contactPhone.slice(1)}?text=${encodeURIComponent(message)}`
  : "#contacto";

const contact = salesUrl("Hola, quiero hablar con un asesor de Kiwi Hub sobre cómo aplicar IA en mi empresa.");

export default function HomePage() {
  return (
    <main id="top" className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeHero contact={contact} />
      <ScrollMotion>
        <Areas />

        <section className={styles.control} id="personas">
          <div className={styles.rules}>
            <h2 data-reveal>Tu equipo decide <em>qué hace la IA.</em></h2>
            <p data-reveal>El agente puede informar el precio de un producto. Para ofrecer un descuento especial, pide autorización al vendedor.</p>
            <ul>
              <li data-reveal><Check />Eliges qué información puede consultar.</li>
              <li data-reveal><Check />Defines qué acciones requieren aprobación.</li>
              <li data-reveal><Check />Asignas los casos especiales a una persona.</li>
            </ul>
          </div>
          <AgentMotion />
        </section>

        <section id="enfoque" className={styles.process}>
          <div className={styles.method}>
            <h2 data-reveal>Cómo implementamos <em>tu agente.</em></h2>
            <div className={styles.meeting} data-reveal>
              <Image src="/kiwi/equipo.webp" alt="Equipo revisando un proyecto" fill unoptimized />
            </div>
          </div>
          <ol className={styles.timeline} data-timeline>
            {steps.map(([title, copy], index) => (
              <li key={title}>
                <span aria-hidden>0{index + 1}</span>
                <div data-reveal>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="sistemas" className={styles.systems}>
          <h2 data-reveal>Otros sistemas <em>para tu negocio.</em></h2>
          <div className={styles.products}>
            {products.map(({ title, image, copy, icon: Icon }) => (
              <a
                key={title}
                className={styles.product}
                href={salesUrl(`Hola, quiero consultar por el sistema de ${title.toLowerCase()} de Kiwi Hub.`)}
                target={siteConfig.contactPhone ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={`Consultar por el sistema de ${title.toLowerCase()}`}
                data-reveal
              >
                <Image src={image} alt="" fill unoptimized />
                <Icon size={30} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{copy}</p>
                <span>Consultar <ArrowUpRight size={18} /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="preguntas" className={styles.faq}>
          <h2 data-reveal>Preguntas <em>frecuentes.</em></h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question} data-reveal>
                <summary>{question} <Plus size={21} aria-hidden /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contacto" className={styles.contact}>
          <Image src="/kiwi/contacto.webp" alt="" fill unoptimized />
          <div data-reveal>
            <h2>¿Qué quieres <em>automatizar?</em></h2>
            <p>Cuéntanos qué tarea le quita más tiempo a tu equipo. Evaluamos cómo automatizarla y te damos un presupuesto.</p>
            {siteConfig.contactPhone && (
              <a className={styles.button} href={contact} target="_blank" rel="noreferrer">
                Hablar por WhatsApp <ArrowUpRight size={20} />
              </a>
            )}
          </div>
        </section>

        <footer className={styles.footer}>
          <a href="#top"><Image src="/kiwi/marca.webp" alt="Kiwi Hub" width={510} height={114} className={styles.logo} unoptimized /></a>
          <Link href="/terminos">Términos y condiciones</Link>
          <a href="#top">Volver arriba <ArrowUp size={16} /></a>
        </footer>
      </ScrollMotion>
    </main>
  );
}

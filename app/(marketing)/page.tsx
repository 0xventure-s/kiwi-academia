import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, CalendarDays, ClipboardList, Headphones, MessagesSquare, Plus } from "lucide-react";

import { absoluteUrl, siteConfig } from "@/lib/site-config";

import { HomeHero } from "./_components/home-hero";
import styles from "./home.module.css";

const homeTitle = "Agentes de IA para empresas";
const homeDescription =
  "Implementamos agentes de IA para atender consultas, coordinar turnos y gestionar pedidos. Tu equipo decide qué automatizar y cuándo intervenir.";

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

const solutions = [
  {
    Icon: MessagesSquare,
    title: "Atención al cliente",
    copy: "El agente responde preguntas sobre precios, horarios y entregas con información de tu negocio. Si el cliente pide hablar con alguien, deriva la consulta con el historial.",
  },
  {
    Icon: Headphones,
    title: "Seguimiento comercial",
    copy: "La IA identifica qué busca cada contacto y reúne los datos que necesita ventas. El asesor recibe la consulta con el producto de interés, el presupuesto y el plazo de compra.",
  },
  {
    Icon: CalendarDays,
    title: "Turnos y reservas",
    copy: "El sistema ofrece horarios según la disponibilidad de cada profesional, confirma la reserva y envía recordatorios. La recepción decide cómo resolver las excepciones.",
  },
  {
    Icon: ClipboardList,
    title: "Pedidos y comandas",
    copy: "El salón envía los pedidos a cocina con las indicaciones de cada mesa. El equipo consulta qué está en preparación y qué puede retirar.",
  },
];

const sectors = [
  {
    title: "Comercio",
    image: "/kiwi/comercio.webp",
    copy: "Responde consultas sobre productos y entregas. Deriva los cambios y las devoluciones al equipo de posventa.",
  },
  {
    title: "Servicios",
    image: "/kiwi/turnos.webp",
    copy: "Organiza la agenda por profesional y duración del servicio. Libera el horario cuando alguien cancela.",
  },
  {
    title: "Gastronomía",
    image: "/kiwi/comandas.webp",
    copy: "Coordina reservas, pedidos por mesa y avisos de cocina para que el personal se concentre en los comensales.",
  },
];

const steps = [
  ["Elegimos la primera tarea", "Revisamos con tu equipo dónde se acumulan las consultas o se repite trabajo. Acordamos qué resultado medir."],
  ["Configuramos las reglas", "Definimos qué información puede consultar el agente, qué acciones puede realizar y quién recibe cada excepción."],
  ["Probamos con tu equipo", "Revisamos casos habituales y situaciones que requieren autorización. Ajustamos las respuestas antes de atender a clientes."],
  ["Activamos y ajustamos", "Acompañamos la puesta en marcha. Revisamos las consultas pendientes y las derivaciones para corregir problemas con el equipo."],
];

const questions = [
  ["¿Cuánto cuesta implementar un agente de IA?", "Depende de las tareas, el volumen de consultas y las herramientas que haya que conectar. Con esos datos preparamos una propuesta con los costos de implementación y operación."],
  ["¿Puedo empezar con una sola tarea?", "Sí. Podemos empezar por responder preguntas frecuentes o confirmar turnos. Después de revisar los resultados con tu equipo, decides si conviene sumar otras tareas."],
  ["¿Puedo seguir usando mis sistemas actuales?", "Revisamos las opciones de conexión de tu agenda, tienda o sistema de gestión. Antes de contratar, sabrás qué datos se pueden consultar y qué acciones requieren una integración adicional."],
  ["¿Qué pasa si la IA no tiene una respuesta?", "Definimos a quién derivar la consulta cuando falta información o se necesita una autorización. Esa persona recibe el contexto para continuar la conversación."],
  ["¿Cuánto tarda la puesta en marcha?", "El plazo depende de las integraciones y de la información disponible. Con la propuesta recibes un calendario de configuración, pruebas y activación."],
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

      <section id="soluciones" className={styles.section}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Soluciones</p>
          <h2>¿Qué tareas puede delegar <em>tu equipo?</em></h2>
        </div>
        <div className={styles.solutions}>
          {solutions.map(({ Icon, title, copy }) => (
            <article key={title}>
              <Icon size={34} strokeWidth={1.5} aria-hidden />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.human}>
        <div className={styles.portrait}>
          <Image src="/kiwi/atencion.webp" alt="Asesora de atención al cliente en una llamada" fill unoptimized />
        </div>
        <div className={styles.humanCopy}>
          <p className={styles.eyebrow}>Atención personalizada</p>
          <h2>¿Cuándo interviene <em>una persona?</em></h2>
          <p>Un cliente quiere cambiar un producto fuera de plazo. La IA reúne los datos de la compra y el motivo del cambio. Tu equipo decide si hace una excepción.</p>
          <p>El asesor recibe el historial y puede continuar la conversación sin pedirle al cliente que repita su caso.</p>
          <a className={styles.textLink} href="#enfoque">Cómo lo implementamos <ArrowDown size={18} /></a>
        </div>
      </section>

      <section id="sectores" className={styles.section}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Sectores</p>
          <h2>IA aplicada a <em>tu negocio.</em></h2>
        </div>
        <div className={styles.sectors}>
          {sectors.map(({ title, image, copy }) => (
            <article key={title}>
              <div className={styles.sectorImage}>
                <Image src={image} alt="" fill unoptimized />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a
                className={styles.textLink}
                href={salesUrl(`Hola, me interesan las soluciones de Kiwi Hub para el sector de ${title.toLowerCase()}.`)}
                target={siteConfig.contactPhone ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={`Consultar por soluciones para ${title.toLowerCase()}`}
              >
                Consultar <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="enfoque" className={styles.process}>
        <div className={styles.section}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Cómo trabajamos</p>
            <h2>Implementación <em>paso a paso.</em></h2>
          </div>
          <div className={styles.steps}>
            <div className={styles.meeting}>
              <Image src="/kiwi/equipo.webp" alt="Equipo de trabajo revisando un proyecto" fill unoptimized />
            </div>
            <ol>
              {steps.map(([title, copy], index) => (
                <li key={title}>
                  <span aria-hidden>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="preguntas" className={styles.faq}>
        <h2>Preguntas <em>frecuentes.</em></h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question} <Plus size={22} aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contacto" className={styles.contact}>
        <h2>¿Qué quieres <em>automatizar?</em></h2>
        <p>Cuéntanos qué tarea le quita más tiempo a tu equipo. Te ayudamos a evaluar por dónde empezar y cuánto costaría.</p>
        {siteConfig.contactPhone && (
          <a className={styles.button} href={contact} target="_blank" rel="noreferrer">
            Hablar por WhatsApp <ArrowUpRight size={20} />
          </a>
        )}
      </section>

      <footer className={styles.footer}>
        <a href="#top"><Image src="/kiwi/marca.webp" alt="Kiwi Hub" width={510} height={114} className={styles.logo} unoptimized /></a>
        <Link href="/terminos">Términos y condiciones</Link>
        <a href="#top">Volver arriba <ArrowUp size={16} /></a>
      </footer>
    </main>
  );
}

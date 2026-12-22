const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://thekiwihub.vercel.app";

const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
const publicUrl = configuredUrl && configuredUrl !== "https://kiwi-academia.vercel.app"
  ? configuredUrl
  : productionUrl;

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Kiwi Hub";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
  /\D/g,
  "",
);

export const siteConfig = {
  name: siteName,
  defaultTitle: `${siteName} | Agentes de IA para empresas`,
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "Agentes de IA para atender consultas, coordinar turnos y gestionar pedidos.",
  shortDescription: "Sistemas e inteligencia artificial para pymes y empresas.",
  url: publicUrl,
  locale: "es_AR",
  language: "es-AR",
  logo: "/kiwi/marca-oscura.webp",
  icons: {
    favicon: "/icons/kiwi-32.png",
    app: "/icons/kiwi-192.png",
    large: "/icons/kiwi-512.png",
    apple: "/icons/apple-touch-icon.png",
  },
  ogImage: "/kiwi/portada.jpg",
  ogImageAlt:
    "Kiwi Hub · Agentes de IA para empresas",
  contactPhone: whatsappNumber ? `+${whatsappNumber}` : undefined,
  keywords: [
    "transformación digital",
    "sistemas para empresas",
    "automatización de procesos",
    "inteligencia artificial para empresas",
    "sistema de turnos",
    "sistema de comandas",
    "agentes de inteligencia artificial",
    "software para pymes",
  ],
  services: [
    {
      name: "Sistema de turnos",
      description:
        "Consulta de horarios disponibles, confirmación de reservas y envío de recordatorios.",
    },
    {
      name: "Sistema de comandas",
      description:
        "Registro de pedidos por mesa y seguimiento de la preparación entre el salón y la cocina.",
    },
    {
      name: "Agentes de inteligencia artificial",
      description:
        "Agentes preparados para responder, clasificar solicitudes y ejecutar tareas dentro de procesos definidos.",
    },
  ],
} as const;

export const absoluteUrl = (path = "/") =>
  new URL(path, `${siteConfig.url}/`).toString();

/**
 * Páginas del menú "Sobre esta iniciativa" (TopBar), en el orden en que
 * aparecen. Reemplazan a la vieja `/sobre-la-iniciativa/` (redirigida en
 * `public/_redirects`).
 */
export const ABOUT_PAGES = [
  { href: "/los-riesgos/", label: "Los riesgos" },
  { href: "/que-proponemos/", label: "Qué proponemos" },
  { href: "/quienes-somos/", label: "Quiénes somos" },
  { href: "/privacidad/", label: "Privacidad" },
  { href: "/recursos/", label: "Recursos" },
  { href: "/quiero-colaborar/", label: "Quiero colaborar" },
  { href: "/contacto/", label: "Contacto" },
] as const;

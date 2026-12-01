export const company = {
  legalName: "Wellgo Transport Inc.",
  shortName: "Wellgo",
  wordmark: "WELLGO",
  address: {
    line1: "2-1895 Rue Grenet",
    line2: "Saint-Laurent, QC H4L 2R7",
    country: "Canada",
    full: "2-1895 Rue Grenet, Saint-Laurent, QC H4L 2R7, Canada",
  },
  phone: "(514) 797-2786",
  phoneHref: "tel:+15147972786",
  email: "info@wellgotransport.com",
  emailHref: "mailto:info@wellgotransport.com",
  quoteHref:
    "mailto:info@wellgotransport.com?subject=Quote%20Request%20%E2%80%94%20Wellgo%20Transport",
  usdot: "2875353",
  mc: "964780",
  locationLabel: "Saint-Laurent, Montreal, Quebec",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#freight", label: "Freight" },
  { href: "#contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "dry-van",
    title: "Dry Van Transportation",
    description:
      "Enclosed trailer capacity for protected freight moves across regional and interstate lanes.",
    image: "/images/service-dry-van.jpg",
  },
  {
    id: "flatbed",
    title: "Flatbed Transportation",
    description:
      "Open-deck equipment for freight that needs flexible loading and securement.",
    image: "/images/service-flatbed.jpg",
  },
  {
    id: "general",
    title: "General Freight",
    description:
      "Reliable handling for everyday shipments that keep supply chains moving.",
    image: "/images/service-general.jpg",
  },
  {
    id: "cross-border",
    title: "Cross-Border Transportation",
    description:
      "Interstate for-hire property carriage, subject to actual operating routes and available capacity.",
    image: "/images/service-cross-border.jpg",
  },
] as const;

export const freightTypes = [
  {
    id: "general-freight",
    title: "General Freight",
    image: "/images/freight-general.jpg",
  },
  {
    id: "paper",
    title: "Paper Products",
    image: "/images/freight-paper.jpg",
  },
  {
    id: "plastic-glass",
    title: "Plastic and Glass",
    image: "/images/freight-plastic-glass.jpg",
  },
  {
    id: "grain",
    title: "Grain, Feed and Hay",
    image: "/images/freight-grain.jpg",
  },
] as const;

export const whyPoints = [
  {
    title: "Professional Service",
    description:
      "Clear communication and careful coordination from first inquiry through delivery.",
  },
  {
    title: "Dependable Transportation",
    description:
      "Focused on reliable freight movement with equipment matched to the load.",
  },
  {
    title: "Flexible Equipment",
    description:
      "Dry van and flatbed capacity to support a range of freight profiles.",
  },
  {
    title: "Customer-Focused Operations",
    description:
      "Built around practical timelines, responsive follow-through, and accountable service.",
  },
] as const;

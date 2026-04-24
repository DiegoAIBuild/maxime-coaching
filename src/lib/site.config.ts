export const siteConfig = {
  // ============================================================
  // BUSINESS INFO
  // ============================================================
  name: "Maxime Coaching",
  tagline: "Transformez votre corps, dépassez vos limites",
  description:
    "Coach sportif personnel à Tours. Programmes sur mesure, suivi individualisé et résultats durables pour tous les niveaux.",
  url: "https://maxime-coaching.vercel.app",
  locale: "fr-FR",

  contact: {
    phone: "06 XX XX XX XX",
    email: "contact@maxime-coaching.fr",
    address: "15 rue Nationale, 37000 Tours",
    city: "Tours",
    postalCode: "37000",
    country: "FR",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2717.5!2d0.6849!3d47.3941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIzJzM4LjgiTiAwwrA0MScwNS42IkU!5e0!3m2!1sfr!2sfr!4v1",
    googleMapsLink:
      "https://www.google.com/maps/search/15+rue+Nationale,+37000+Tours",
    transport: "Tram ligne A — arrêt Place Jean Jaurès",
  },

  hours: {
    label: "Lun-Sam 7h-21h",
    closed: "Fermé le dimanche",
    structured: "Mo-Sa 07:00-21:00",
  },

  social: {
    instagram: "https://instagram.com/maxime-coaching",
    facebook: "https://facebook.com/maxime-coaching",
  },

  // ============================================================
  // DESIGN TOKENS
  // ============================================================
  theme: {
    primary: "#16A34A",
    primaryLight: "#4ADE80",
    accent: "#F59E0B",
    background: "#F0FDF4",
    backgroundAlt: "#FFFFFF",
    text: "#14532D",
    textMuted: "#166534",
    border: "#BBF7D0",
  },

  // ============================================================
  // CONTENT SECTIONS
  // ============================================================
  hero: {
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
    cta: { label: "Séance d'essai gratuite", href: "/contact" },
    ctaSecondary: { label: "Voir les programmes", href: "/programmes" },
  },

  about: {
    title: "Votre coach, votre allié",
    paragraphs: [
      "Diplômé d'État et passionné de sport depuis plus de 15 ans, je mets mon expertise au service de votre transformation. Que vous souhaitiez perdre du poids, gagner en muscle ou améliorer vos performances, je construis un programme 100% adapté à vos objectifs.",
      "Ma méthode repose sur trois piliers : un entraînement progressif et varié, un suivi nutritionnel personnalisé, et un accompagnement mental pour rester motivé sur la durée. Chaque séance est pensée pour vous faire progresser tout en respectant votre corps.",
    ],
    signature: "Maxime, coach sportif certifié",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },

  programs: [
    {
      name: "Coaching Personnel",
      price: "50€/séance",
      description:
        "Séances individuelles adaptées à vos objectifs. Programme sur mesure, correction posturale et suivi de progression.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80",
    },
    {
      name: "Cours Collectifs",
      price: "15€/séance",
      description:
        "Entraînements en petit groupe (6-8 personnes). Énergie collective, émulation et convivialité pour se dépasser ensemble.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
    },
    {
      name: "Programme Perte de Poids",
      price: "450€ / 12 semaines",
      description:
        "Programme complet de 12 semaines combinant entraînement, nutrition et suivi hebdomadaire pour des résultats durables.",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&q=80",
    },
    {
      name: "Préparation Sportive",
      price: "60€/séance",
      description:
        "Préparation physique ciblée pour compétitions, sports d'équipe ou défis personnels. Planification périodisée et tests de performance.",
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80",
    },
  ],

  testimonials: [
    {
      text: "En 3 mois avec Maxime, j'ai perdu 12 kg et retrouvé une énergie que je n'avais plus depuis des années. Son programme est exigeant mais tellement efficace.",
      author: "Caroline D.",
      role: "Programme Perte de Poids",
      rating: 5,
    },
    {
      text: "Maxime sait exactement comment vous pousser sans vous casser. Chaque séance est différente, motivante, et on voit les résultats semaine après semaine.",
      author: "Thomas M.",
      role: "Coaching Personnel",
      rating: 5,
    },
    {
      text: "Grâce à la préparation sportive de Maxime, j'ai amélioré mon temps au semi-marathon de 18 minutes. Un vrai professionnel qui maîtrise son sujet.",
      author: "Julien R.",
      role: "Préparation Sportive",
      rating: 5,
    },
  ],

  // ============================================================
  // SEO / SCHEMA.ORG
  // ============================================================
  seo: {
    title: "Maxime Coaching Tours | Coach Sportif Personnel",
    description:
      "Coach sportif personnel à Tours. Coaching individuel, cours collectifs, programmes perte de poids et préparation sportive. Séance d'essai gratuite.",
    keywords: [
      "coach sportif tours",
      "personal trainer tours",
      "coaching sportif tours",
      "salle de sport tours",
      "perte de poids tours",
      "préparation physique tours",
    ],
    ogImage: "/og-image.jpg",
  },

  schema: {
    "@context": "https://schema.org" as const,
    "@type": "HealthAndBeautyBusiness" as const,
    name: "Maxime Coaching",
    image: "https://maxime-coaching.vercel.app/og-image.jpg",
    address: {
      "@type": "PostalAddress" as const,
      streetAddress: "15 rue Nationale",
      addressLocality: "Tours",
      postalCode: "37000",
      addressCountry: "FR",
    },
    telephone: "+33600000000",
    priceRange: "€€",
    openingHours: "Mo-Sa 07:00-21:00",
  },
} as const;

export type SiteConfig = typeof siteConfig;

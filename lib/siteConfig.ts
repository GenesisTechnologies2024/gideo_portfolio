export const siteConfig = {
  site: {
    name: "Gideon Kirumira",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://gideonkirumira.com",
    description: "Safety-led entrepreneur. Enterprise. Stewardship. Legacy.",
    tagline: "Enterprise. Safety. Legacy.",
  },
  social: {
    instagram: "https://instagram.com/gideonkirumirakgkk",
    twitter: "https://x.com/gideonkirumira",
    press: "press@gideonkirumira.com",
    partnerships: "partnerships@gideonkirumira.com",
    admin: "admin@gideonkirumira.com",
  },
  contactTopics: [
    "Partnerships",
    "Media",
    "Speaking",
    "Philanthropy",
    "Other",
  ] as const,
  og: {
    defaultImage: "/og/gk-portrait.jpg",
    twitterCard: "summary_large_image",
  },
  navigation: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Enterprises", href: "/enterprises" },
    { name: "Philanthropy", href: "/philanthropy" },
    { name: "Motorsport", href: "/motorsport" },
    { name: "Media", href: "/media" },
    { name: "Insights", href: "/insights" },
    { name: "Events", href: "/events" },
    { name: "Social", href: "/social" },
    { name: "Contact", href: "/contact" },
  ],
} as const;

export type ContactTopic = typeof siteConfig.contactTopics[number];

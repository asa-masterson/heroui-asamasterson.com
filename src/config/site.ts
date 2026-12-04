export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Asa Masterson",
  description:
    "Business Computing graduate & software developer based in Oxford, UK.",
  navItems: [
    { label: "Home", icon: "home" as const, href: "/" },
    { label: "About", icon: "user" as const, href: "/about/" },
    { label: "Projects", icon: "folder" as const, href: "/projects/#web" },
    { label: "Games", icon: "gamepad" as const, href: "/projects/#games" },
  ],
  navMenuItems: [
    { label: "Home", icon: "home" as const, href: "/" },
    { label: "About", icon: "user" as const, href: "/about/" },
    { label: "Projects", icon: "folder" as const, href: "/projects/#web" },
    { label: "Games", icon: "gamepad" as const, href: "/projects/#games" },
  ],
  links: {
    email: "mailto:contact@asamasterson.com",
    github: "https://github.com/asa-masterson",
    twitter: "https://twitter.com/pigsarepinkk",
    linkedin: "https://www.linkedin.com/in/asa-masterson/",
    instagram: "https://www.instagram.com/asa_the_apricot/",
    pigsarepink:
      "https://pigsare.pink/?utm_source=asamasterson.com&utm_medium=referral&utm_campaign=hero",
  },
};

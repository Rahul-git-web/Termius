/**
 * Application constants for Termius
 */

export const APP_NAME = "Termius";
export const APP_ROLE = "Full Stack Developer";
export const APP_DESCRIPTION =
  "Termius — Full Stack Developer Portfolio specializing in React, Next.js, TypeScript, Node.js, and modern web applications.";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com",
    placeholderLabel: "GitHub (Profile Link Coming Soon)",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    placeholderLabel: "LinkedIn (Profile Link Coming Soon)",
  },
] as const;

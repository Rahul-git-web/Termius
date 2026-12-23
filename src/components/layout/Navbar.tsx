"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Send } from "lucide-react";
import { NAV_LINKS, APP_ROLE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TermiusLogo } from "@/components/ui/TermiusLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b dark:border-white/[0.08] border-slate-200/80 dark:bg-[#030712]/80 bg-white/80 backdrop-blur-xl transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl py-1 min-w-0 shrink"
        >
          <TermiusLogo size="md" subtitle={APP_ROLE} uppercase />
        </Link>

        {/* Desktop Navigation Links (show on lg: 1024px+) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 dark:bg-white/[0.03] bg-slate-100/80 p-1.5 rounded-full border dark:border-white/[0.08] border-slate-200/90"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "dark:text-cyan-300 dark:bg-cyan-500/15 dark:border dark:border-cyan-500/30 dark:shadow-[0_0_15px_-3px_rgba(56,189,248,0.3)] text-indigo-700 bg-white border border-indigo-200 shadow-sm"
                    : "dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-white/[0.05] text-slate-600 hover:text-slate-950 hover:bg-slate-200/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action: Theme Toggle & Contact Button & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto">
          {/* Theme Toggle Button (Desktop & Mobile) */}
          <ThemeToggle />

          <div className="hidden sm:flex items-center">
            <Button
              href="/contact"
              variant="outline"
              size="sm"
              icon={<Send className="w-3.5 h-3.5" />}
              iconPosition="right"
              className="text-xs font-semibold tracking-wider"
            >
              Contact Me
            </Button>
          </div>

          {/* Mobile / Tablet Menu Button (show on < lg) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-xl dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.08] text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shrink-0"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={NAV_LINKS}
        pathname={pathname}
      />
    </header>
  );
}

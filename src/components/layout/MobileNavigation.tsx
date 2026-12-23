"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Send, FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TermiusLogo } from "@/components/ui/TermiusLogo";
import { APP_ROLE } from "@/lib/constants";

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  links: readonly { href: string; label: string }[];
  pathname: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  links,
  pathname,
}: MobileNavigationProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-between dark:bg-[#030712]/95 bg-white/95 backdrop-blur-xl animate-in fade-in duration-200 transition-colors"
    >
      {/* Top Header bar with Theme Toggle and Close button */}
      <div className="flex items-center justify-between px-6 py-5 border-b dark:border-white/[0.08] border-slate-200">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center group"
        >
          <TermiusLogo size="md" subtitle={APP_ROLE} uppercase />
        </Link>

        <div className="flex items-center gap-2">
          {/* Mobile Theme Toggle */}
          <ThemeToggle size="sm" />

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded-xl dark:text-slate-300 text-slate-700 hover:dark:text-white hover:text-slate-950 dark:hover:bg-white/[0.08] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Nav Links */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <p className="text-[11px] font-semibold uppercase tracking-wider dark:text-slate-500 text-slate-400 mb-4 font-mono">
          Portfolio Navigation
        </p>
        <nav className="flex flex-col gap-2">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? "dark:bg-cyan-500/10 dark:text-cyan-400 dark:border dark:border-cyan-500/25 dark:shadow-inner bg-indigo-50 text-indigo-700 border border-indigo-200"
                    : "dark:text-slate-300 text-slate-700 hover:dark:text-white hover:text-slate-950 dark:hover:bg-white/[0.04] hover:bg-slate-100"
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full dark:bg-cyan-400 bg-indigo-600 shadow-[0_0_8px_#38bdf8]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Featured Project Quick Link */}
        <div className="mt-8 pt-8 border-t dark:border-white/[0.08] border-slate-200">
          <p className="text-[11px] font-semibold uppercase tracking-wider dark:text-slate-500 text-slate-400 mb-4 font-mono">
            Featured Highlight
          </p>
          <div className="flex flex-col gap-2">
            <Link
              href="/projects/workcomposer"
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                pathname.includes("workcomposer")
                  ? "dark:bg-indigo-500/10 dark:text-indigo-300 dark:border dark:border-indigo-500/25 bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "dark:text-slate-300 text-slate-700 hover:dark:text-white hover:text-slate-950 dark:hover:bg-white/[0.04] hover:bg-slate-100"
              }`}
            >
              <FolderGit2 className="w-4 h-4 dark:text-cyan-400 text-indigo-600" />
              <span>WorkComposer Live App</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Contact CTA */}
      <div className="p-6 border-t dark:border-white/[0.08] border-slate-200 dark:bg-[#020617]/50 bg-slate-50/80">
        <Button
          href="/contact"
          variant="primary"
          size="lg"
          className="w-full"
          icon={<Send className="w-4 h-4" />}
          iconPosition="right"
          onClick={onClose}
        >
          Contact Me
        </Button>
      </div>
    </div>
  );
}

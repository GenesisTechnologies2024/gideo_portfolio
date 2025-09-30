"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MainNav } from "@/components/nav/MainNav";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-brand-gold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <span className="text-brand-bg font-bold text-lg font-display">
                GK
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-display font-semibold text-brand-fg">
                Gideon Kirumira
              </h1>
              <p className="text-xs text-brand-mute font-sans">
                Enterprise. Safety. Legacy.
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <MainNav />

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden lg:block">
              <Button asChild>
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

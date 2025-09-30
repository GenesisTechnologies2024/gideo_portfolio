"use client";

import Link from "next/link";
import { Instagram, Twitter, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function SiteFooter() {
  return (
    <footer className="bg-brand-surface border-t border-brand-gold/10">
      <Container>
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                  <span className="text-brand-bg font-bold text-xl font-display">
                    GK
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-display font-semibold text-brand-fg">
                    Gideon Kirumira
                  </h3>
                  <p className="text-brand-mute font-sans">
                    Enterprise. Safety. Legacy.
                  </p>
                </div>
              </Link>
              <p className="text-brand-mute text-sm leading-relaxed max-w-md">
                Safety-led entrepreneur stewarding businesses in safety, security, and enterprise development—advancing family legacy with a modern, impact-first lens.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-brand-fg mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {siteConfig.navigation.slice(0, 5).map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-brand-mute hover:text-brand-gold transition-colors duration-300 text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-display font-semibold text-brand-fg mb-4">
                Stay Updated
              </h4>
              <p className="text-brand-mute text-sm mb-4">
                Get insights on safety, enterprise, and community impact.
              </p>
              <form className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="text-sm"
                />
                <Button size="sm" className="w-full">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-12 pt-8 border-t border-brand-gold/10">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                <Link
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-mute hover:text-brand-gold transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </Link>
                <Link
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-mute hover:text-brand-gold transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </Link>
                <Link
                  href={`mailto:${siteConfig.social.admin}`}
                  className="text-brand-mute hover:text-brand-gold transition-colors duration-300"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-brand-mute">
                <Link href="/legal" className="hover:text-brand-gold transition-colors">
                  Privacy
                </Link>
                <Link href="/legal#terms" className="hover:text-brand-gold transition-colors">
                  Terms
                </Link>
                <span>© 2024 Gideon Kirumira. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

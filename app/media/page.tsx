"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Download, ExternalLink, Calendar, FileText } from "lucide-react";
import Link from "next/link";
import pressData from "@/data/press.json";
import { siteConfig } from "@/lib/siteConfig";

export default function Media() {
  return (
    <>
      {/* Hero Section */}
      <Section className="pt-24 pb-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-fluid-xl font-display font-bold text-brand-fg mb-6">
              Media & Press
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Resources for journalists, media professionals, and anyone interested in covering safety, enterprise, and community impact stories.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Media Kit */}
      <Section>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
              Media Kit
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Download official resources including bios, photos, and company information for your coverage.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: "Official Bios",
                description: "40, 120, and 300-word versions",
                download: "bios.zip"
              },
              {
                icon: Download,
                title: "Portrait Photos",
                description: "High-resolution color and B/W portraits",
                download: "portraits.zip"
              },
              {
                icon: FileText,
                title: "Brand Assets",
                description: "GK monogram, brand guide, and logos",
                download: "brand-assets.zip"
              },
              {
                icon: FileText,
                title: "Company One-Pagers",
                description: "Trigger Enterprises and KPI Security profiles",
                download: "company-profiles.zip"
              },
              {
                icon: FileText,
                title: "Fact Sheet",
                description: "Key statistics and background information",
                download: "fact-sheet.pdf"
              },
              {
                icon: FileText,
                title: "Press Release Template",
                description: "Template for official announcements",
                download: "press-template.docx"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-4">
                    {item.description}
                  </p>
                  <Button asChild variant="ghost" size="sm" className="w-full">
                    <a href={`/media-kit/${item.download}`} download>
                      <Download size={16} className="mr-2" />
                      Download
                    </a>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <a href="/media-kit/complete-media-kit.zip" download>
                <Download size={20} className="mr-2" />
                Download Complete Media Kit
              </a>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Press Coverage */}
      <Section background="surface">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
              Recent Press Coverage
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Latest articles, interviews, and media mentions covering safety, enterprise, and community impact.
            </p>
          </motion.div>

          <div className="space-y-6">
            {pressData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover>
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-brand-gold font-display font-bold text-lg">
                          {item.publisher.split(' ').map(word => word[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-brand-fg mb-1">
                          {item.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-brand-mute">
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                          <span>{item.publisher}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-brand-mute text-sm mb-4">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={item.link} target="_blank" rel="noopener noreferrer">
                          Read Article <ExternalLink size={16} className="ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Press Contact */}
      <Section>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
              Press Inquiries
            </h2>
            <p className="text-brand-mute mb-8">
              For media interviews, press releases, or additional information, please contact our press team.
            </p>
            <div className="space-y-4">
              <Button asChild size="lg">
                <a href={`mailto:${siteConfig.social.press}?subject=Press Inquiry`}>
                  Contact Press Team
                </a>
              </Button>
              <p className="text-brand-mute text-sm">
                <a href={`mailto:${siteConfig.social.press}`} className="hover:text-brand-gold transition-colors">
                  {siteConfig.social.press}
                </a>
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

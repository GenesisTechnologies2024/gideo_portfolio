"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Target, Heart } from "lucide-react";
import Link from "next/link";

export default function About() {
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
              About Gideon Kirumira
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Safety-led entrepreneur focused on building trusted enterprises that serve communities with integrity and impact.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Bio Section */}
      <Section background="surface">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-fluid-lg font-display text-brand-fg mb-6">
                Building on Legacy
              </h2>
              <div className="space-y-4 text-brand-mute leading-relaxed">
                <p>
                  Gideon Kirumira is an entrepreneur focused on safety-led businesses and enterprise services. Building on a family tradition of stewardship and community investment, he works across operations, talent, and partnerships to scale trusted services in Uganda and the region.
                </p>
                <p>
                  His interests span safety equipment supply, private security operations, and motorsport safety, alongside philanthropic programs for youth and skills development.
                </p>
                <p>
                  With a commitment to operational excellence and community impact, Gideon approaches business with the understanding that sustainable growth comes from building trust, maintaining high standards, and creating value that extends beyond profit.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-brand-surface rounded-2xl flex items-center justify-center">
                <div className="w-32 h-32 bg-brand-gold/10 rounded-full flex items-center justify-center">
                  <span className="text-brand-gold font-display font-bold text-4xl">
                    GK
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Fast Facts */}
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
              Fast Facts
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Key information about focus areas, location, and interests.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: "Focus Areas",
                description: "Safety • Security • Operations • Community"
              },
              {
                icon: MapPin,
                title: "Based in",
                description: "Kampala, Uganda"
              },
              {
                icon: Heart,
                title: "Interests",
                description: "Motorsport safety, enterprise development, youth programs"
              },
              {
                icon: GraduationCap,
                title: "Education",
                description: "Business & Management [VERIFY institution/year]"
              }
            ].map((fact, index) => (
              <motion.div
                key={fact.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <fact.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    {fact.title}
                  </h3>
                  <p className="text-brand-mute text-sm">
                    {fact.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Quote Section */}
      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-16 h-px bg-brand-gold mx-auto mb-8" />
            <blockquote className="text-fluid-lg font-display text-brand-gold italic mb-6">
              "Excellence is patience with standards."
            </blockquote>
            <cite className="text-brand-mute font-sans">— Gideon Kirumira</cite>
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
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
              Interested in Collaboration?
            </h2>
            <p className="text-brand-mute mb-8">
              Let's discuss how we can work together to build safer, more prosperous communities through responsible enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/enterprises">View Enterprises</Link>
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

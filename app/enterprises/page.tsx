"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Flame, Users } from "lucide-react";
import Link from "next/link";
import companiesData from "@/data/companies.json";

export default function Enterprises() {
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
              Trusted Enterprises
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Disciplined operators in safety and enterprise services, building trusted solutions for communities and businesses across Uganda and the region.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Companies Grid */}
      <Section>
        <Container>
          <div className="space-y-16">
            {companiesData.map((company, index) => (
              <motion.div
                key={company.id}
                id={company.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="aspect-video bg-brand-surface rounded-2xl flex items-center justify-center">
                    <div className="w-24 h-24 bg-brand-gold/10 rounded-full flex items-center justify-center">
                      <span className="text-brand-gold font-display font-bold text-2xl">
                        {company.name.split(' ').map(word => word[0]).join('')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
                    {company.name}
                  </h2>
                  <p className="text-brand-mute mb-6 leading-relaxed">
                    {company.summary}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display font-semibold text-brand-fg mb-3">
                        Services
                      </h3>
                      <ul className="space-y-2">
                        {company.services.map((service, serviceIndex) => (
                          <li key={serviceIndex} className="flex items-center text-brand-mute">
                            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3" />
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-brand-fg mb-3">
                        Key Highlights
                      </h3>
                      <ul className="space-y-2">
                        {company.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="flex items-center text-brand-mute">
                            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button asChild>
                        <Link href={`/contact?topic=Partnerships&company=${company.id}`}>
                          {company.cta.primary} <ArrowRight size={16} className="ml-2" />
                        </Link>
                      </Button>
                      <Button asChild variant="ghost">
                        <Link href={`/contact?topic=Partnerships&company=${company.id}`}>
                          {company.cta.secondary}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values Section */}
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
              Our Values
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              The principles that guide our operations and drive our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Safety First",
                description: "Every decision prioritizes the safety and well-being of our clients, employees, and communities."
              },
              {
                icon: Flame,
                title: "Quality Excellence",
                description: "We maintain the highest standards in all our services, from equipment to training to operations."
              },
              {
                icon: Users,
                title: "Community Impact",
                description: "Our success is measured not just by profit, but by the positive impact we create in communities."
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    {value.title}
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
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
              Ready to Partner?
            </h2>
            <p className="text-brand-mute mb-8">
              Whether you need safety equipment, security services, or strategic partnerships, we're here to help build solutions that work.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Start a Conversation</Link>
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

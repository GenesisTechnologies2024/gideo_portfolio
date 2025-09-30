"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Heart, Users, GraduationCap, Shield, Target, Award } from "lucide-react";
import Link from "next/link";

export default function Philanthropy() {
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
              Philanthropy & Impact
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Quiet impact; measurable outcomes. Building safer, more prosperous communities through strategic partnerships and sustainable programs.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Impact Pillars */}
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
              Impact Pillars
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Three core areas where we focus our community investment and partnership efforts.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Youth & Skills",
                description: "Empowering young people with practical skills, safety training, and entrepreneurship education to build sustainable futures.",
                metrics: "500+ trainees certified",
                programs: ["Safety Training Programs", "Entrepreneurship Workshops", "Skills Development Courses", "Mentorship Programs"]
              },
              {
                icon: Shield,
                title: "Safety for Communities",
                description: "Building community resilience through safety education, emergency preparedness, and access to essential safety resources.",
                metrics: "50+ community sessions",
                programs: ["Community Safety Workshops", "Emergency Preparedness Training", "Safety Equipment Donations", "First Aid Training"]
              },
              {
                icon: Target,
                title: "Enterprise Enablement",
                description: "Supporting local businesses and entrepreneurs with resources, training, and strategic partnerships for sustainable growth.",
                metrics: "25+ partnerships formed",
                programs: ["Business Development Support", "Access to Markets", "Technical Training", "Strategic Partnerships"]
              }
            ].map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
                    <pillar.icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-6 leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="mb-6">
                    <p className="text-2xl font-display font-bold text-brand-gold mb-2">
                      {pillar.metrics}
                    </p>
                    <p className="text-xs text-brand-mute">Current Impact</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-fg mb-3">Programs Include:</h4>
                    <ul className="space-y-2">
                      {pillar.programs.map((program, programIndex) => (
                        <li key={programIndex} className="flex items-center text-brand-mute text-sm">
                          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3" />
                          {program}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Impact Metrics */}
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
              Measurable Impact
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Tracking progress and outcomes to ensure our community investments create lasting change.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: GraduationCap,
                number: "500+",
                label: "Youth Trained",
                description: "Skills development and safety training programs completed"
              },
              {
                icon: Heart,
                number: "50+",
                label: "Community Sessions",
                description: "Safety awareness and emergency preparedness workshops"
              },
              {
                icon: Award,
                number: "25+",
                label: "Partnerships",
                description: "Strategic collaborations with local organizations"
              },
              {
                icon: Target,
                number: "15+",
                label: "Scholarships",
                description: "Educational support for promising students"
              }
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-8 h-8 text-brand-gold" />
                </div>
                <div className="text-3xl font-display font-bold text-brand-gold mb-2">
                  {metric.number}
                </div>
                <h3 className="font-display font-semibold text-brand-fg mb-2">
                  {metric.label}
                </h3>
                <p className="text-brand-mute text-sm">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Approach */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-fluid-lg font-display text-brand-fg mb-6">
                Our Approach
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Sustainable Impact
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    We focus on programs that create lasting change, not just temporary relief. Every initiative is designed with long-term sustainability in mind.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Community-Led
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    Our programs are developed in partnership with local communities, ensuring they address real needs and have local ownership.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Measurable Outcomes
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    We track progress and measure impact to ensure our investments are creating the intended positive change in communities.
                  </p>
                </div>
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
                  <Heart className="w-16 h-16 text-brand-gold" />
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
              Partner With Us
            </h2>
            <p className="text-brand-mute mb-8">
              Interested in collaborating on community impact initiatives? Let's discuss how we can work together to create lasting change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact?topic=Philanthropy">Partner on a Program</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/contact?topic=Philanthropy">Sponsor a Cohort</Link>
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

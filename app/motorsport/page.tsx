"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Shield, Zap, Users, Award, AlertTriangle, Settings } from "lucide-react";
import Link from "next/link";

export default function Motorsport() {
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
              Motorsport & Safety
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Safety stewardship in motorsport. Building incident readiness, marshal training, and track safety standards across East Africa.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Safety Focus Areas */}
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
              Safety Focus Areas
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Comprehensive approach to motorsport safety, from track standards to emergency response.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Track Safety Standards",
                description: "Establishing and maintaining comprehensive safety protocols for race tracks and events across the region.",
                highlights: ["Safety barrier installation", "Track inspection protocols", "Emergency access routes", "Medical facility standards"]
              },
              {
                icon: Users,
                title: "Marshal Training",
                description: "Training and certifying track marshals in incident response, safety procedures, and emergency protocols.",
                highlights: ["Emergency response training", "Flag signaling protocols", "Incident management", "Communication systems"]
              },
              {
                icon: AlertTriangle,
                title: "Incident Readiness",
                description: "Building comprehensive incident response capabilities with proper equipment and trained personnel.",
                highlights: ["Emergency response teams", "Safety equipment provision", "Medical coordination", "Evacuation procedures"]
              },
              {
                icon: Settings,
                title: "Equipment Standards",
                description: "Ensuring proper safety equipment is available and meets international standards for all events.",
                highlights: ["Safety gear requirements", "Fire suppression systems", "Medical equipment", "Communication devices"]
              },
              {
                icon: Award,
                title: "Driver Safety Programs",
                description: "Safety education and certification programs for drivers at all levels of motorsport competition.",
                highlights: ["Safety briefings", "Driver training", "Safety certification", "Ongoing education"]
              },
              {
                icon: Zap,
                title: "Event Safety Management",
                description: "Comprehensive safety planning and execution for motorsport events of all sizes.",
                highlights: ["Pre-event inspections", "Safety team coordination", "Real-time monitoring", "Post-event reviews"]
              }
            ].map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
                    <area.icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    {area.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-6 leading-relaxed">
                    {area.description}
                  </p>
                  <ul className="space-y-2">
                    {area.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="flex items-center text-brand-mute text-sm">
                        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Partnerships */}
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
                Strategic Partnerships
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Central Motor Club [VERIFY role/title]
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    Collaborating on track safety protocols, marshal training programs, and event safety standards for regional motorsport activities.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Regional Motorsport Bodies
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    Working with regional motorsport organizations to establish consistent safety standards and best practices across East Africa.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    Safety Equipment Suppliers
                  </h3>
                  <p className="text-brand-mute text-sm leading-relaxed">
                    Partnering with international suppliers to ensure access to high-quality safety equipment that meets global standards.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card>
                <h3 className="font-display font-semibold text-brand-fg mb-6">
                  Impact Highlights
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-3xl font-display font-bold text-brand-gold mb-2">
                      50+
                    </div>
                    <p className="text-brand-fg font-medium mb-1">Marshals Trained</p>
                    <p className="text-brand-mute text-sm">
                      Track marshals certified in safety and emergency response
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-display font-bold text-brand-gold mb-2">
                      20+
                    </div>
                    <p className="text-brand-fg font-medium mb-1">Events Supported</p>
                    <p className="text-brand-mute text-sm">
                      Motorsport events with comprehensive safety management
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-display font-bold text-brand-gold mb-2">
                      5+
                    </div>
                    <p className="text-brand-fg font-medium mb-1">Track Upgrades</p>
                    <p className="text-brand-mute text-sm">
                      Safety improvements implemented at regional tracks
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Workshops & Training */}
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
              Training Programs
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Comprehensive training and certification programs for all levels of motorsport participants.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Track Marshal Certification",
                description: "Comprehensive training program covering emergency response, flag procedures, and incident management.",
                duration: "3 days",
                level: "Beginner to Advanced"
              },
              {
                title: "Safety Officer Training",
                description: "Advanced program for event safety officers responsible for overall safety coordination and management.",
                duration: "5 days",
                level: "Advanced"
              },
              {
                title: "Driver Safety Briefing",
                description: "Mandatory safety briefing for all drivers covering track rules, safety procedures, and emergency protocols.",
                duration: "Half day",
                level: "All Levels"
              },
              {
                title: "Equipment Inspection Training",
                description: "Technical training for inspecting and certifying safety equipment and track facilities.",
                duration: "2 days",
                level: "Intermediate to Advanced"
              }
            ].map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover>
                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    {program.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-4 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-brand-mute">Duration:</span>
                      <span className="text-brand-fg ml-2">{program.duration}</span>
                    </div>
                    <div>
                      <span className="text-brand-mute">Level:</span>
                      <span className="text-brand-fg ml-2">{program.level}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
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
              Request Safety Advisory
            </h2>
            <p className="text-brand-mute mb-8">
              Need safety consulting for your motorsport event or track? Let's discuss how we can help ensure world-class safety standards.
            </p>
            <Button asChild size="lg">
              <Link href="/contact?topic=Partnerships">Get In Touch</Link>
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

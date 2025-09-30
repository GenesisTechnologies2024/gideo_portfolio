"use client";

import { Hero } from "@/components/hero/Hero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import companiesData from "@/data/companies.json";
import pressData from "@/data/press.json";
import socialData from "@/data/social.json";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Users, Shield, Award } from "lucide-react";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Gideon Kirumira",
    "jobTitle": "Entrepreneur",
    "nationality": "Ugandan",
    "url": siteConfig.site.url,
    "image": `${siteConfig.site.url}${siteConfig.og.defaultImage}`,
    "sameAs": [
      siteConfig.social.instagram,
      siteConfig.social.twitter
    ],
    "worksFor": [
      { "@type": "Organization", "name": "Trigger Enterprises Ltd" },
      { "@type": "Organization", "name": "KPI Security Services" }
    ]
  };
  
  return (
    <>
      <JsonLd data={personJsonLd} />
      
      {/* Hero Section */}
      <Hero
        title="Enterprise. Safety. Legacy."
        subtitle="Gideon Kirumira"
        description="Safety-led entrepreneur stewarding businesses in safety, security, and enterprise development—advancing family legacy with a modern, impact-first lens."
        primaryCTA={{
          text: "View Enterprises",
          href: "/enterprises"
        }}
        secondaryCTA={{
          text: "Contact",
          href: "/contact"
        }}
        backgroundImage="/images/hero/kampala-skyline.jpg"
      />

      {/* Signature Statement */}
      <Section className="text-center">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <p className="text-fluid-lg font-display text-brand-gold italic">
              "We build quietly, with precision—and let value speak."
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Enterprise Strip */}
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
              Trusted Enterprises
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Disciplined operators in safety and enterprise services across Uganda and the region.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companiesData.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="text-center h-full">
                  <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-brand-gold font-display font-bold text-xl">
                      {company.name.split(' ').map(word => word[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2">
                    {company.name}
                  </h3>
                  <p className="text-brand-mute text-sm mb-4">
                    {company.summary}
                  </p>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/enterprises#${company.id}`}>
                      Learn More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Impact Snapshot */}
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
              Measurable Impact
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Building safer communities through education, training, and strategic partnerships.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                number: "500+",
                label: "Youth Trained",
                description: "Skills development and safety training programs"
              },
              {
                icon: Shield,
                number: "50+",
                label: "Safety Sessions",
                description: "Community safety awareness initiatives"
              },
              {
                icon: Award,
                number: "25+",
                label: "Partnerships",
                description: "Strategic collaborations for impact"
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-brand-gold" />
                </div>
                <div className="text-3xl font-display font-bold text-brand-gold mb-2">
                  {stat.number}
                </div>
                <h3 className="font-display font-semibold text-brand-fg mb-2">
                  {stat.label}
                </h3>
                <p className="text-brand-mute text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
        </div>
        </Container>
      </Section>

      {/* Latest Section */}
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
              Latest Insights & Press
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Stay updated with the latest developments in safety, enterprise, and community impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pressData.slice(0, 3).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center">
                      <span className="text-brand-gold font-display font-bold text-sm">
                        {item.publisher.split(' ').map(word => word[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-fg">{item.publisher}</p>
                      <p className="text-xs text-brand-mute">{new Date(item.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={item.link} target="_blank" rel="noopener noreferrer">
                      Read More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Social Marquee */}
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
              Connect & Follow
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Join the conversation on safety, enterprise, and community impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {socialData.instagram.posts.slice(0, 6).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="aspect-square relative overflow-hidden rounded-lg group cursor-pointer"
              >
                <div className="w-full h-full bg-brand-surface flex items-center justify-center">
                  <span className="text-brand-gold font-display text-2xl">IG</span>
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">View Post</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/social">View All Social</Link>
            </Button>
    </div>
        </Container>
      </Section>

      {/* Bottom CTA */}
      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="w-24 h-px bg-brand-gold mx-auto mb-8" />
            <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
              Ready to Partner?
            </h2>
            <p className="text-brand-mute mb-8">
              Let's discuss how we can work together to build safer, more prosperous communities.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

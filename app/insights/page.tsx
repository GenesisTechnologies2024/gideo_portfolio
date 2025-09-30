"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, FileText } from "lucide-react";
import Link from "next/link";

// Sample insights data (in production, this would come from MDX files)
const sampleInsights = [
  {
    id: "designing-for-safety",
    title: "Designing for Safety: Building Operations That Don't Fail Loudly",
    excerpt: "Safety isn't just about compliance—it's about designing systems that prevent failure before it happens. Exploring the principles of safety-first operations.",
    date: "2024-01-15",
    readTime: "8 min read",
    tags: ["Safety", "Operations", "Systems Thinking"]
  },
  {
    id: "responsible-growth",
    title: "What Responsible Growth Looks Like in Essential Services",
    excerpt: "In sectors like safety and security, growth must be measured and intentional. How we think about scaling without compromising quality or community trust.",
    date: "2023-12-10",
    readTime: "6 min read",
    tags: ["Growth", "Enterprise", "Community"]
  },
  {
    id: "community-partnerships",
    title: "On Community Partnerships: Quiet Work, Real Outcomes",
    excerpt: "The most impactful community work happens away from spotlights. Reflections on building partnerships that create lasting change.",
    date: "2023-11-05",
    readTime: "7 min read",
    tags: ["Community", "Impact", "Partnerships"]
  }
];

export default function Insights() {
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
              Insights & Essays
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Thoughts on operations, safety culture, leadership, and building businesses that serve communities with integrity.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Featured Article */}
      {sampleInsights[0] && (
        <Section>
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card hover className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="aspect-video lg:aspect-square bg-brand-bg rounded-lg flex items-center justify-center">
                    <FileText className="w-16 h-16 text-brand-gold" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 bg-brand-gold/10 rounded-full text-brand-gold text-xs font-medium">
                        Featured
                      </span>
                      <div className="flex items-center text-brand-mute text-sm">
                        <Calendar size={14} className="mr-1" />
                        {new Date(sampleInsights[0].date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-brand-mute text-sm">
                        <Clock size={14} className="mr-1" />
                        {sampleInsights[0].readTime}
                      </div>
                    </div>
                    <h2 className="text-fluid-lg font-display text-brand-fg mb-4">
                      {sampleInsights[0].title}
                    </h2>
                    <p className="text-brand-mute mb-6 leading-relaxed">
                      {sampleInsights[0].excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {sampleInsights[0].tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-brand-surface rounded-full text-brand-mute text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button asChild>
                      <Link href={`/insights/${sampleInsights[0].id}`}>
                        Read Article <ArrowRight size={16} className="ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </Container>
        </Section>
      )}

      {/* All Articles */}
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
              All Articles
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Essays, reflections, and insights on building responsible enterprises.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleInsights.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="aspect-video bg-brand-bg rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-12 h-12 text-brand-gold" />
                  </div>
                  <div className="flex items-center space-x-4 mb-3 text-sm">
                    <div className="flex items-center text-brand-mute">
                      <Calendar size={14} className="mr-1" />
                      {new Date(article.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-brand-mute">
                      <Clock size={14} className="mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-brand-fg mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-brand-mute text-sm mb-4 leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-brand-surface rounded-full text-brand-mute text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button asChild variant="ghost" size="sm" className="w-full">
                    <Link href={`/insights/${article.id}`}>
                      Read More <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Newsletter CTA */}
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
              Get New Insights
            </h2>
            <p className="text-brand-mute mb-8">
              Subscribe to receive new articles and insights on safety, enterprise, and community impact.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Subscribe to Updates</Link>
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

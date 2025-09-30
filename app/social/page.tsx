"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Instagram, Twitter, ExternalLink, Calendar } from "lucide-react";
import Link from "next/link";
import socialData from "@/data/social.json";
import { siteConfig } from "@/lib/siteConfig";

export default function Social() {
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
              Connect & Follow
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Join the conversation on safety, enterprise, and community impact. Follow for insights, updates, and behind-the-scenes content.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Social Links */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                <h2 className="font-display font-semibold text-brand-fg mb-4">
                  Instagram
                </h2>
                <p className="text-brand-mute mb-6">
                  Visual stories about safety training, community impact, and behind-the-scenes moments from our enterprises.
                </p>
                <Button asChild>
                  <Link href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                    Follow @gideonkirumirakgkk <ExternalLink size={16} className="ml-2" />
                  </Link>
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <Twitter className="w-8 h-8 text-white" />
                </div>
                <h2 className="font-display font-semibold text-brand-fg mb-4">
                  Twitter / X
                </h2>
                <p className="text-brand-mute mb-6">
                  Quick thoughts on safety culture, enterprise development, and industry insights.
                </p>
                <Button asChild>
                  <Link href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer">
                    Follow @gideonkirumira <ExternalLink size={16} className="ml-2" />
                  </Link>
                </Button>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Instagram Feed */}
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
              Latest Instagram Posts
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Recent updates and visual content from our Instagram feed.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {socialData.instagram.posts.map((post, index) => (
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
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <div className="text-center">
                    <p className="text-white text-sm font-medium mb-2 line-clamp-3">
                      {post.caption}
                    </p>
                    <div className="flex items-center justify-center text-white/80 text-xs">
                      <Calendar size={12} className="mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="ghost">
              <Link href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                View All Posts on Instagram <ExternalLink size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Twitter Feed */}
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
              Recent Tweets
            </h2>
            <p className="text-brand-mute max-w-2xl mx-auto">
              Latest thoughts and insights shared on Twitter.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialData.twitter.posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <Twitter className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-fg">@gideonkirumira</p>
                      <p className="text-xs text-brand-mute">
                        {new Date(post.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-brand-mute text-sm mb-4 leading-relaxed">
                    {post.text}
                  </p>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={post.link} target="_blank" rel="noopener noreferrer">
                      View Tweet <ExternalLink size={14} className="ml-1" />
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="ghost">
              <Link href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer">
                Follow on Twitter <ExternalLink size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Newsletter CTA */}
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
              Stay Updated
            </h2>
            <p className="text-brand-mute mb-8">
              Get insights on safety, enterprise, and community impact delivered to your inbox.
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

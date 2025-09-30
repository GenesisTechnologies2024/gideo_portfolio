"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import eventsData from "@/data/events.json";

export default function Events() {
  const upcomingEvents = eventsData.filter((event) => event.type === "upcoming");
  const pastEvents = eventsData.filter((event) => event.type === "past");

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
              Events & Engagements
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Join us at upcoming events, talks, and community training sessions. View past initiatives and download resources.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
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
                Upcoming Events
              </h2>
              <p className="text-brand-mute max-w-2xl mx-auto">
                Mark your calendar for these upcoming talks, training sessions, and community initiatives.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card hover className="h-full">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-16 h-16 bg-brand-gold/10 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-brand-gold font-display font-bold text-xl">
                          {new Date(event.startDate).getDate()}
                        </span>
                        <span className="text-brand-mute text-xs">
                          {new Date(event.startDate).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-brand-fg mb-2">
                          {event.title}
                        </h3>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center text-brand-mute">
                            <MapPin size={14} className="mr-2" />
                            {event.location}
                          </div>
                          <div className="flex items-center text-brand-mute">
                            <Calendar size={14} className="mr-2" />
                            {new Date(event.startDate).toLocaleDateString()} 
                            {event.endDate && event.endDate !== event.startDate && 
                              ` - ${new Date(event.endDate).toLocaleDateString()}`
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-brand-mute text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>
                    <Button asChild variant="ghost" size="sm" className="w-full">
                      <Link href={`/contact?topic=Speaking&event=${event.id}`}>
                        Learn More <ArrowRight size={16} className="ml-2" />
                      </Link>
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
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
                Past Events
              </h2>
              <p className="text-brand-mute max-w-2xl mx-auto">
                Highlights from previous events, initiatives, and community engagements.
              </p>
            </motion.div>

            <div className="space-y-8">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card hover>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                            <span className="text-brand-gold font-display font-bold text-lg">
                              {new Date(event.startDate).getDate()}
                            </span>
                            <span className="text-brand-mute text-xs">
                              {new Date(event.startDate).toLocaleDateString("en-US", { month: "short" })}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-display font-semibold text-brand-fg mb-2">
                              {event.title}
                            </h3>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center text-brand-mute">
                                <MapPin size={14} className="mr-2" />
                                {event.location}
                              </div>
                              <div className="flex items-center text-brand-mute">
                                <Calendar size={14} className="mr-2" />
                                {new Date(event.startDate).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-brand-mute text-sm leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                      {event.gallery && event.gallery.length > 0 && (
                        <div className="grid grid-cols-3 gap-2">
                          {event.gallery.slice(0, 3).map((image, imageIndex) => (
                            <div key={imageIndex} className="aspect-square bg-brand-surface rounded-lg flex items-center justify-center">
                              <span className="text-brand-gold font-display text-xs">IMG</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Speaking Invitation CTA */}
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
              Invite Gideon to Speak
            </h2>
            <p className="text-brand-mute mb-8">
              Interested in having Gideon speak at your event about safety, enterprise development, or community impact? We'd love to hear from you.
            </p>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/contact?topic=Speaking">Request Speaker Engagement</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/media">Download Media Kit</Link>
                </Button>
              </div>
              <p className="text-brand-mute text-sm">
                Topics include: Safety Culture • Enterprise Development • Community Partnerships • Motorsport Safety
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

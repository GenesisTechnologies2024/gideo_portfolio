"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    topic: "Partnerships" as const,
    message: "",
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  if (isSubmitted) {
    return (
      <Section className="pt-24 pb-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8 text-brand-gold" />
            </div>
            <h1 className="text-fluid-lg font-display text-brand-fg mb-4">
              Message Sent Successfully
            </h1>
            <p className="text-brand-mute mb-8">
              Thank you for reaching out. We'll get back to you within 24 hours.
            </p>
            <Button onClick={() => setIsSubmitted(false)}>
              Send Another Message
            </Button>
          </motion.div>
        </Container>
      </Section>
    );
  }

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
              Get In Touch
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Ready to discuss partnerships, media inquiries, or collaboration opportunities? We'd love to hear from you.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Form & Info */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card>
                <h2 className="font-display font-semibold text-brand-fg mb-6">
                  Send a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      label="Organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Email *"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-fg mb-2">
                      Topic *
                    </label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-brand-surface border border-brand-gold/20 rounded-lg text-brand-fg focus-ring transition-colors"
                      required
                    >
                      {siteConfig.contactTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Textarea
                    label="Message *"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your inquiry..."
                    required
                  />

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 text-brand-gold bg-brand-surface border-brand-gold/20 rounded focus-ring"
                      required
                    />
                    <label htmlFor="consent" className="text-sm text-brand-mute">
                      I consent to the processing of my personal data for the purpose of responding to this inquiry.{" "}
                      <a href="/legal" className="text-brand-gold hover:underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !formData.consent}
                    className="w-full"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-display font-semibold text-brand-fg mb-6">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-fg mb-1">Email</h3>
                      <p className="text-brand-mute text-sm">
                        <a href={`mailto:${siteConfig.social.admin}`} className="hover:text-brand-gold transition-colors">
                          {siteConfig.social.admin}
                        </a>
                      </p>
                      <p className="text-brand-mute text-sm">
                        <a href={`mailto:${siteConfig.social.press}`} className="hover:text-brand-gold transition-colors">
                          {siteConfig.social.press} (Press)
                        </a>
                      </p>
                      <p className="text-brand-mute text-sm">
                        <a href={`mailto:${siteConfig.social.partnerships}`} className="hover:text-brand-gold transition-colors">
                          {siteConfig.social.partnerships} (Partnerships)
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-fg mb-1">Location</h3>
                      <p className="text-brand-mute text-sm">
                        Kampala, Uganda
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card>
                <h3 className="font-display font-semibold text-brand-fg mb-4">
                  Response Time
                </h3>
                <p className="text-brand-mute text-sm mb-4">
                  We typically respond to inquiries within 24 hours during business days.
                </p>
                <p className="text-brand-mute text-sm">
                  For urgent matters, please indicate "URGENT" in your message subject line.
                </p>
              </Card>

              <Card>
                <h3 className="font-display font-semibold text-brand-fg mb-4">
                  Privacy Notice
                </h3>
                <p className="text-brand-mute text-sm">
                  We do not sell or share personal data. All information provided is used solely for responding to your inquiry and is handled in accordance with our{" "}
                  <a href="/legal" className="text-brand-gold hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>
    </>
  );
}

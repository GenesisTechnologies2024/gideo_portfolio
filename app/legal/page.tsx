"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { Shield, FileText, Cookie } from "lucide-react";

export default function Legal() {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">("privacy");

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
              Legal Information
            </h1>
            <p className="text-fluid-md text-brand-mute leading-relaxed">
              Privacy policy, terms of service, and legal information for gideonkirumira.com
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Tab Navigation */}
      <Section>
        <Container>
          <div className="flex justify-center mb-12">
            <div className="flex bg-brand-surface rounded-lg p-1">
              <button
                onClick={() => setActiveTab("privacy")}
                className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                  activeTab === "privacy"
                    ? "bg-brand-gold text-brand-bg"
                    : "text-brand-mute hover:text-brand-fg"
                }`}
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setActiveTab("terms")}
                className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                  activeTab === "terms"
                    ? "bg-brand-gold text-brand-bg"
                    : "text-brand-mute hover:text-brand-fg"
                }`}
              >
                Terms of Service
              </button>
            </div>
          </div>

          {/* Privacy Policy */}
          {activeTab === "privacy" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h2 className="text-2xl font-display font-semibold text-brand-fg">
                    Privacy Policy
                  </h2>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-brand-mute mb-6">
                    <strong>Last updated:</strong> January 2024
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Information We Collect
                  </h3>
                  <p className="text-brand-mute mb-4">
                    We collect information you provide directly to us, such as when you:
                  </p>
                  <ul className="text-brand-mute mb-6 space-y-2">
                    <li>• Fill out our contact form</li>
                    <li>• Subscribe to our newsletter</li>
                    <li>• Request information about our services</li>
                    <li>• Communicate with us via email</li>
                  </ul>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    How We Use Your Information
                  </h3>
                  <p className="text-brand-mute mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="text-brand-mute mb-6 space-y-2">
                    <li>• Respond to your inquiries and requests</li>
                    <li>• Provide information about our services</li>
                    <li>• Send you updates and newsletters (with your consent)</li>
                    <li>• Improve our website and services</li>
                  </ul>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Information Sharing
                  </h3>
                  <p className="text-brand-mute mb-6">
                    We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Data Security
                  </h3>
                  <p className="text-brand-mute mb-6">
                    We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Your Rights
                  </h3>
                  <p className="text-brand-mute mb-4">
                    You have the right to:
                  </p>
                  <ul className="text-brand-mute mb-6 space-y-2">
                    <li>• Access your personal information</li>
                    <li>• Correct inaccurate information</li>
                    <li>• Request deletion of your information</li>
                    <li>• Withdraw consent for data processing</li>
                  </ul>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Contact Us
                  </h3>
                  <p className="text-brand-mute">
                    If you have questions about this Privacy Policy, please contact us at{" "}
                    <a href="mailto:admin@gideonkirumira.com" className="text-brand-gold hover:underline">
                      admin@gideonkirumira.com
                    </a>
                  </p>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Terms of Service */}
          {activeTab === "terms" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h2 className="text-2xl font-display font-semibold text-brand-fg">
                    Terms of Service
                  </h2>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-brand-mute mb-6">
                    <strong>Last updated:</strong> January 2024
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Acceptance of Terms
                  </h3>
                  <p className="text-brand-mute mb-6">
                    By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Use License
                  </h3>
                  <p className="text-brand-mute mb-4">
                    Permission is granted to temporarily download one copy of the materials on this website for personal, non-commercial transitory viewing only.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Disclaimer
                  </h3>
                  <p className="text-brand-mute mb-6">
                    The materials on this website are provided on an 'as is' basis. Gideon Kirumira makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Limitations
                  </h3>
                  <p className="text-brand-mute mb-6">
                    In no event shall Gideon Kirumira or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Accuracy of Materials
                  </h3>
                  <p className="text-brand-mute mb-6">
                    The materials appearing on this website could include technical, typographical, or photographic errors. Gideon Kirumira does not warrant that any of the materials on its website are accurate, complete, or current.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Links
                  </h3>
                  <p className="text-brand-mute mb-6">
                    Gideon Kirumira has not reviewed all of the sites linked to this website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Gideon Kirumira.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Modifications
                  </h3>
                  <p className="text-brand-mute mb-6">
                    Gideon Kirumira may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                  </p>

                  <h3 className="font-display font-semibold text-brand-fg mb-4">
                    Contact Information
                  </h3>
                  <p className="text-brand-mute">
                    If you have any questions about these Terms of Service, please contact us at{" "}
                    <a href="mailto:admin@gideonkirumira.com" className="text-brand-gold hover:underline">
                      admin@gideonkirumira.com
                    </a>
                  </p>
                </div>
              </Card>
            </motion.div>
          )}
        </Container>
      </Section>
    </>
  );
}

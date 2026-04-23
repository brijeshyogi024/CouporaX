import Layout from "@/components/Layout";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: April 2026</p>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <h2 className="font-heading text-2xl font-semibold text-foreground">Information We Collect</h2>
            <p>When you visit CouporaX, we may collect certain information automatically, including your IP address, browser type, operating system, referring URLs, and information about how you interact with our website.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">How We Use Your Information</h2>
            <p>We use the information we collect to improve our website, analyze usage patterns, personalize your experience, and provide you with relevant travel deals and content.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Cookies</h2>
            <p>Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on your device that help us remember your preferences and understand how you use our site.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Third-Party Links</h2>
            <p>Our website contains links to third-party websites, including travel booking platforms. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us through our contact page.</p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

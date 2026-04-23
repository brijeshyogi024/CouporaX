import Layout from "@/components/Layout";
import { motion } from "framer-motion";

export default function TermsOfService() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: April 2026</p>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <h2 className="font-heading text-2xl font-semibold text-foreground">Acceptance of Terms</h2>
            <p>By accessing and using CouporaX, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Use of Website</h2>
            <p>CouporaX provides travel deal information, coupon codes, and related content for informational purposes. We do not directly sell travel services or process bookings.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Accuracy of Information</h2>
            <p>While we strive to keep all coupon codes and deals up-to-date, we cannot guarantee that every offer listed on our website is currently active or accurate. Travel companies may change or discontinue offers without notice.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Intellectual Property</h2>
            <p>All content on CouporaX, including text, graphics, logos, and images, is the property of CouporaX or its content suppliers and is protected by intellectual property laws.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Limitation of Liability</h2>
            <p>CouporaX is not liable for any damages arising from the use of our website or reliance on the information provided. Travel bookings are made directly with the travel companies, and their terms and conditions apply.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the new terms.</p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

import Layout from "@/components/Layout";
import { motion } from "framer-motion";

export default function AffiliateDisclosure() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Affiliate Disclosure</h1>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>CouporaX is a participant in various affiliate marketing programs. This means that when you click on certain links on our website and make a purchase or complete a booking, we may earn a commission at no additional cost to you.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">How It Works</h2>
            <p>We partner with travel companies, airlines, hotel booking platforms, and other travel service providers. When we feature their deals, coupons, or offers on our website, some of these may contain affiliate links. If you use these links to make a booking or purchase, the travel company pays us a small referral fee.</p>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Our Commitment to You</h2>
            <p>Our editorial content is not influenced by our affiliate partnerships. We strive to provide honest, accurate, and helpful information about travel deals and coupons. Our recommendations are based on genuine value to our readers, not on commission rates.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>We only recommend services and products we believe offer genuine value</li>
              <li>Our deal rankings are based on actual savings potential, not commission rates</li>
              <li>We clearly identify sponsored content when applicable</li>
              <li>Using our affiliate links never increases the price you pay</li>
            </ul>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Questions?</h2>
            <p>If you have any questions about our affiliate relationships, please feel free to contact us. We believe in full transparency with our readers.</p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

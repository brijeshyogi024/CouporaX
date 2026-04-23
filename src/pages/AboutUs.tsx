import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Heart, Shield, Target, Users } from "lucide-react";

const values = [
  { icon: Target, title: "Best Deals", desc: "We curate only the most valuable travel deals and coupon codes." },
  { icon: Shield, title: "Verified Offers", desc: "Every coupon is verified by our team before being published." },
  { icon: Users, title: "Community First", desc: "Built by travelers, for travelers. Your savings are our priority." },
  { icon: Heart, title: "Passion for Travel", desc: "We believe everyone deserves to explore the world affordably." },
];

export default function AboutUs() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="text-gradient">CouporaX</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl">
            We're on a mission to help every traveler save money on their adventures. From flights to hotels, buses to holiday packages — we find the best deals so you don't have to.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <v.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <h2 className="font-heading text-2xl font-semibold text-foreground">Our Story</h2>
            <p>CouporaX was founded with a simple idea: travel should be accessible to everyone. We noticed that finding the best travel deals was time-consuming and confusing, with deals scattered across dozens of websites. So we created a single, trusted platform that brings all the best offers together.</p>
            <p>Today, we track deals from over 12 major travel companies and help thousands of travelers save money every month. Our team manually verifies every coupon code to ensure you never waste time on expired or invalid offers.</p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

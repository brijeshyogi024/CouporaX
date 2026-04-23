import { motion } from "framer-motion";
import { BadgeCheck, Headphones, ShieldCheck, Sparkles, TrendingUp, Wallet } from "lucide-react";

const reasons = [
  { icon: BadgeCheck, title: "Verified Daily", desc: "Every coupon is hand-tested by our team before going live." },
  { icon: Wallet, title: "Real Savings", desc: "Average ₹2,400 saved per booking by our community of travelers." },
  { icon: ShieldCheck, title: "100% Safe", desc: "We only link to official partner sites — no shady redirects." },
  { icon: TrendingUp, title: "Always Trending", desc: "Auto-updated every hour with the freshest travel offers." },
  { icon: Sparkles, title: "Exclusive Deals", desc: "Negotiated codes you won't find on any other coupon site." },
  { icon: Headphones, title: "Friendly Support", desc: "Real humans on email & WhatsApp, replying within hours." },
];

const reviews = [
  { name: "Aarav S.", role: "Solo traveler", text: "Saved ₹3,200 on my Goa flight using a MakeMyTrip code I found here. Game changer!", rating: 5 },
  { name: "Neha K.", role: "Family planner", text: "The hotel deals on Booking.com are unreal. Booked Manali for half the price.", rating: 5 },
  { name: "Rohit M.", role: "Frequent flyer", text: "I check this site before every booking now. The exclusive Yatra codes alone paid for my trip.", rating: 5 },
];

export default function TrustSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
          Why <span className="text-gradient">25,000+ travelers</span> trust us
        </h2>
        <p className="text-muted-foreground">Built by travelers, for travelers — every deal is verified before it reaches you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-card-glow transition-shadow"
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
              <r.icon className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">{r.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mb-8">
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">What travelers are saying</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <motion.figure
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <div className="flex gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }).map((_, idx) => (
                <span key={idx} className="text-secondary">★</span>
              ))}
            </div>
            <blockquote className="text-sm text-foreground leading-relaxed mb-4">"{r.text}"</blockquote>
            <figcaption className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{r.name}</span> · {r.role}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
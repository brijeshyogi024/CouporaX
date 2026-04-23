import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bus, Hotel, Palmtree, Plane, ArrowUpRight } from "lucide-react";
import { coupons } from "@/data/coupons";

const categoryItems = [
  { key: "flights", label: "Flights", desc: "Cheap domestic & intl tickets", icon: Plane, path: "/flights", filter: (c: typeof coupons[number]) => /flight/i.test(c.category) },
  { key: "hotels", label: "Hotels", desc: "Budget rooms to luxury resorts", icon: Hotel, path: "/hotels", filter: (c: typeof coupons[number]) => /hotel/i.test(c.category) },
  { key: "bus", label: "Bus Tickets", desc: "Routes across India, big savings", icon: Bus, path: "/bus-tickets", filter: (c: typeof coupons[number]) => /bus/i.test(c.category) },
  { key: "packages", label: "Holiday Packages", desc: "Beach, hill & weekend escapes", icon: Palmtree, path: "/holiday-packages", filter: (c: typeof coupons[number]) => /package/i.test(c.category) },
];

export default function CategoryGrid() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
            Top <span className="text-gradient">Categories</span>
          </h2>
          <p className="text-muted-foreground">Pick your travel mode and start saving instantly.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categoryItems.map((c, i) => {
          const count = coupons.filter(c.filter).length;
          const Icon = c.icon;
          return (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={c.path}
                className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card p-6 hover:shadow-card-glow hover:-translate-y-1 transition-all"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-1">{c.label}</h3>
                <p className="text-sm text-muted-foreground mb-4">{c.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                  {count} active deals
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
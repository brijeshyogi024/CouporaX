import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { companies } from "@/data/companies";
import { coupons } from "@/data/coupons";
import CompanyCard from "@/components/CompanyCard";
import CouponCard from "@/components/CouponCard";
import Seo from "@/components/Seo";
import Newsletter from "@/components/sections/Newsletter";
import RecentlyViewed from "@/components/sections/RecentlyViewed";
import { Link } from "react-router-dom";
import { Plane, Hotel, Bus, Palmtree, Sparkles } from "lucide-react";

interface CategoryConfig {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  gradient: string;
  filterFn: (category: string) => boolean;
  couponCategory: string;
  emoji: string;
}

const categoryConfigs: Record<string, CategoryConfig> = {
  flights: {
    title: "Flight Deals",
    subtitle: "Find the best flight coupon codes and discounts from top airlines and travel agencies across India and worldwide.",
    icon: Plane,
    gradient: "from-emerald-400 to-green-600",
    filterFn: (cat) => cat.toLowerCase().includes("flight"),
    couponCategory: "Flights",
    emoji: "✈️",
  },
  hotels: {
    title: "Hotel Deals",
    subtitle: "Save big on hotel bookings with exclusive coupon codes and offers from the best hotel booking platforms.",
    icon: Hotel,
    gradient: "from-yellow-400 to-amber-500",
    filterFn: (cat) => cat.toLowerCase().includes("hotel") || cat.toLowerCase().includes("reviews"),
    couponCategory: "Hotels",
    emoji: "🏨",
  },
  "bus-tickets": {
    title: "Bus Ticket Deals",
    subtitle: "Get discounts on bus ticket bookings across all major routes in India with verified coupon codes.",
    icon: Bus,
    gradient: "from-lime-400 to-emerald-500",
    filterFn: (cat) => cat.toLowerCase().includes("bus"),
    couponCategory: "Bus",
    emoji: "🚌",
  },
  "holiday-packages": {
    title: "Holiday Package Deals",
    subtitle: "Explore amazing holiday and vacation packages at discounted prices with our exclusive deals and offers.",
    icon: Palmtree,
    gradient: "from-teal-400 to-green-500",
    filterFn: (cat) => cat.toLowerCase().includes("package"),
    couponCategory: "Packages",
    emoji: "🌴",
  },
};

export default function CategoryPage({ categoryKey }: { categoryKey: string }) {
  const config = categoryConfigs[categoryKey];

  if (!config) return null;

  const filteredCompanies = companies.filter((c) => config.filterFn(c.category));
  const filteredCoupons = coupons.filter((c) => c.category === config.couponCategory);
  const Icon = config.icon;

  const otherCategories = Object.entries(categoryConfigs).filter(([k]) => k !== categoryKey);

  return (
    <Layout>
      <Seo
        title={`${config.title} — Verified Coupons & Offers | CouporaX`}
        description={config.subtitle}
      />
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${config.gradient} shadow-xl mb-6`}
            >
              <Icon className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-4">
              {config.emoji} {config.title.split(" ")[0]}{" "}
              <span className="text-gradient">{config.title.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">{config.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20 max-w-6xl">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 mb-16 -mt-6"
        >
          {[
            { label: "Companies", value: filteredCompanies.length },
            { label: "Active Coupons", value: filteredCoupons.length },
            { label: "Verified Deals", value: filteredCoupons.filter((c) => c.isVerified).length },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-2xl px-8 py-4 text-center">
              <div className="font-heading text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Companies */}
        {filteredCompanies.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                Top {config.title.split(" ")[0]} Companies
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCompanies.map((company, i) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <CompanyCard company={company} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Coupons */}
        {filteredCoupons.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                Latest {config.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCoupons.map((coupon, i) => (
                <motion.div
                  key={coupon.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <CouponCard coupon={coupon} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {filteredCompanies.length === 0 && filteredCoupons.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">{config.emoji}</div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Coming Soon!</h3>
            <p className="text-muted-foreground">We're adding new {config.title.toLowerCase()} every day. Check back soon!</p>
          </div>
        )}

        {/* Cross-link to other categories */}
        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">Explore More Travel Deals</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {otherCategories.map(([key, c]) => {
              const OtherIcon = c.icon;
              return (
                <Link
                  key={key}
                  to={`/${key}`}
                  className="group flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:shadow-card-glow hover:-translate-y-0.5 transition-all"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center shrink-0`}>
                    <OtherIcon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {c.title.split(" ")[0]}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <RecentlyViewed />
      <Newsletter />
    </Layout>
  );
}

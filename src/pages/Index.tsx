import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Flame, Plane, Star, TrendingUp, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import FloatingElements from "@/components/FloatingElements";
import CouponCard from "@/components/CouponCard";
import CompanyCard from "@/components/CompanyCard";
import BlogCard from "@/components/BlogCard";
import Seo from "@/components/Seo";
import TrendingStrip from "@/components/sections/TrendingStrip";
import CategoryGrid from "@/components/sections/CategoryGrid";
import TrustSection from "@/components/sections/TrustSection";
import Newsletter from "@/components/sections/Newsletter";
import RecentlyViewed from "@/components/sections/RecentlyViewed";
import { companies } from "@/data/companies";
import { coupons } from "@/data/coupons";
import { blogs } from "@/data/blogs";

const stats = [
  { icon: Zap, label: "Active Coupons", value: "50+" },
  { icon: Star, label: "Travel Companies", value: "12+" },
  { icon: TrendingUp, label: "Savings Made", value: "₹2Cr+" },
];

export default function Index() {
  const featuredCoupons = coupons.filter((c) => c.isExclusive).slice(0, 6);
  const trendingCoupons = coupons.filter((c) => c.tag === "Trending" || c.tag === "Limited Time").slice(0, 6);
  const topCompanies = companies.slice(0, 6);
  const latestBlogs = blogs.slice(0, 3);

  return (
    <Layout>
      <Seo
        title="CouporaX — Best Travel Coupons & Deals India"
        description="Verified flight, hotel, bus & holiday coupon codes from MakeMyTrip, Yatra, Booking.com & more. Save up to 50% on every travel booking."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "CouporaX",
          url: typeof window !== "undefined" ? window.location.origin : "",
          potentialAction: {
            "@type": "SearchAction",
            target: `${typeof window !== "undefined" ? window.location.origin : ""}/companies?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6"
            >
              <Plane className="w-4 h-4" /> Your Travel Savings Destination
            </motion.div>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              Best Deals on{" "}
              <span className="text-gradient">Flights, Hotels & Holidays</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Verified coupon codes & exclusive offers from India's top travel brands. Save up to <span className="font-semibold text-foreground">₹5,000</span> on every booking — flights, hotels, buses & holiday packages.
            </p>

            <div className="relative max-w-xl mb-10 group">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl group-focus-within:bg-primary/30 transition-all opacity-0 group-focus-within:opacity-100" />
              <div className="relative flex items-center bg-card border border-border rounded-2xl p-1 shadow-lg shadow-primary/5 group-focus-within:border-primary transition-all">
                <div className="flex items-center justify-center w-12 h-12 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
                <input 
                  type="text" 
                  placeholder="Search for store or deal (e.g. MakeMyTrip)..." 
                  className="flex-1 bg-transparent border-none outline-none text-base h-12 px-2"
                />
                <button className="bg-hero-gradient text-white px-6 h-12 rounded-xl font-bold hover:shadow-lg transition-all hidden sm:block">
                  Search
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/companies"
                className="inline-flex items-center gap-2 bg-hero-gradient text-primary-foreground font-semibold px-8 py-3.5 rounded-xl hover:shadow-float hover:-translate-y-0.5 transition-all"
              >
                Shop Deals Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/flights"
                className="inline-flex items-center gap-2 bg-card border border-border text-foreground font-semibold px-8 py-3.5 rounded-xl hover:bg-muted transition-colors"
              >
                Explore Flights
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-6 mt-16"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-border rounded-xl px-6 py-4"
              >
                <stat.icon className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-heading font-bold text-xl text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending ticker */}
      <TrendingStrip />

      {/* Top Categories */}
      <CategoryGrid />

      {/* Exclusive Coupons */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
              Exclusive <span className="text-gradient">Deals</span>
            </h2>
            <p className="text-muted-foreground">Hand-picked offers you won't find elsewhere</p>
          </div>
          <Link to="/companies" className="hidden md:flex items-center gap-1 text-primary text-sm font-medium hover:underline">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCoupons.map((coupon, i) => (
            <CouponCard key={coupon.id} coupon={coupon} index={i} />
          ))}
        </div>
      </section>

      {/* Trending Now */}
      {trendingCoupons.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
                <Flame className="w-3.5 h-3.5" /> Limited time
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
                Trending <span className="text-gradient">Now</span> 🔥
              </h2>
              <p className="text-muted-foreground">Best price today — claim before they expire</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {trendingCoupons.map((coupon, i) => (
              <CouponCard key={coupon.id} coupon={coupon} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Recently viewed */}
      <RecentlyViewed />

      {/* Top Companies */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
              Top Travel <span className="text-gradient">Companies</span>
            </h2>
            <p className="text-muted-foreground">Browse deals from trusted travel brands</p>
          </div>
          <Link to="/companies" className="hidden md:flex items-center gap-1 text-primary text-sm font-medium hover:underline">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topCompanies.map((company, i) => (
            <CompanyCard key={company.id} company={company} index={i} />
          ))}
        </div>
      </section>

      {/* Why choose us + reviews */}
      <TrustSection />

      {/* Latest Blogs */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
              Travel <span className="text-gradient">Insights</span>
            </h2>
            <p className="text-muted-foreground">Tips, guides & hacks for smart travelers</p>
          </div>
          <Link to="/blogs" className="hidden md:flex items-center gap-1 text-primary text-sm font-medium hover:underline">
            All Posts <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latestBlogs.map((blog, i) => (
            <BlogCard key={blog.id} blog={blog} index={i} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-hero-gradient rounded-2xl p-10 md:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
          <div className="relative z-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Never Miss a Travel Deal Again
            </h2>
            <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
              Bookmark CouporaX and check back regularly for the latest exclusive coupons and offers from top travel brands.
            </p>
            <Link
              to="/companies"
              className="inline-flex items-center gap-2 bg-card text-foreground font-semibold px-8 py-3.5 rounded-xl hover:shadow-float hover:-translate-y-0.5 transition-all"
            >
              Browse All Deals <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}

import Layout from "@/components/Layout";
import CompanyCard from "@/components/CompanyCard";
import { companies } from "@/data/companies";
import { motion } from "framer-motion";
import Seo from "@/components/Seo";
import Newsletter from "@/components/sections/Newsletter";

export default function Companies() {
  return (
    <Layout>
      <Seo
        title="All Travel Brands & Coupon Sources | CouporaX"
        description="Browse verified coupon codes from MakeMyTrip, Yatra, Booking.com, Goibibo, RedBus & more. India's top travel brands, all in one place."
      />
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-3">
            All Travel <span className="text-gradient">Companies</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Browse coupons and deals from India's most trusted travel brands.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {companies.map((company, i) => (
            <CompanyCard key={company.id} company={company} index={i} />
          ))}
        </div>
      </div>
      <Newsletter />
    </Layout>
  );
}

import { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import CouponCard from "@/components/CouponCard";
import CompanyCard from "@/components/CompanyCard";
import BlogCard from "@/components/BlogCard";
import Seo from "@/components/Seo";
import RecentlyViewed from "@/components/sections/RecentlyViewed";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";
import { companies } from "@/data/companies";
import { coupons } from "@/data/coupons";
import { blogs } from "@/data/blogs";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Star, Tag } from "lucide-react";

export default function CompanyDetail() {
  const { slug } = useParams();
  const company = companies.find((c) => c.slug === slug);
  const companyCoupons = coupons.filter((c) => c.companySlug === slug);
  const { track } = useRecentlyViewed();

  const relatedCompanies = useMemo(() => {
    if (!company) return [];
    return companies
      .filter((c) => c.slug !== company.slug && c.category === company.category)
      .slice(0, 3);
  }, [company]);

  const relatedCoupons = useMemo(() => {
    if (!company) return [];
    const cats = new Set(companyCoupons.map((c) => c.category));
    return coupons
      .filter((c) => c.companySlug !== company.slug && cats.has(c.category))
      .slice(0, 3);
  }, [company, companyCoupons]);

  const recommendedBlogs = useMemo(() => blogs.slice(0, 3), []);

  useEffect(() => {
    if (company) {
      track({
        type: "company",
        id: company.id,
        slug: company.slug,
        title: company.name,
        subtitle: company.category,
        url: `/company/${company.slug}`,
      });
    }
  }, [company, track]);

  if (!company) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Company Not Found</h1>
          <Link to="/companies" className="text-primary hover:underline">← Back to Companies</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Seo
        title={`${company.name} Coupons & Offers — Save Big | CouporaX`}
        description={`${companyCoupons.length}+ verified ${company.name} coupon codes & deals. ${company.description}`}
        type="article"
      />
      <div className="container mx-auto px-4 py-16">
        <Link to="/companies" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-8">
          <ArrowLeft className="w-4 h-4" /> All Companies
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="flex items-center gap-5 mb-4">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center text-4xl overflow-hidden border border-border">
              <img
                src={company.logoImage}
                alt={`${company.name} logo`}
                className="w-full h-full object-contain p-2"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement!.textContent = company.logo;
                }}
              />
            </div>
            <div className="flex-1">
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{company.name}</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-accent text-accent" /> {company.rating}
                </span>
                <span className="text-sm text-muted-foreground">{company.category}</span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Tag className="w-3.5 h-3.5" /> {companyCoupons.length} live deals
                </span>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl mb-5">{company.description}</p>

        </motion.div>

        <h2 className="font-heading text-2xl font-bold mb-6">
          {companyCoupons.length} {company.name} Coupons & Offers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {companyCoupons.map((coupon, i) => (
            <CouponCard key={coupon.id} coupon={coupon} index={i} />
          ))}
        </div>
        {companyCoupons.length === 0 && (
          <p className="text-muted-foreground text-center py-10">No coupons available for this company right now.</p>
        )}
      </div>

      {relatedCoupons.length > 0 && (
        <section className="container mx-auto px-4 pb-12">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-2xl font-bold text-foreground">You May Also Like</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedCoupons.map((c, i) => (
              <CouponCard key={c.id} coupon={c} index={i} />
            ))}
          </div>
        </section>
      )}

      {relatedCompanies.length > 0 && (
        <section className="container mx-auto px-4 pb-12">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
            Similar Brands in <span className="text-gradient">{company.category}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedCompanies.map((c, i) => (
              <CompanyCard key={c.id} company={c} index={i} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed excludeId={company.id} excludeType="company" />

      <section className="container mx-auto px-4 py-12">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Travel Tips & Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedBlogs.map((b, i) => (
            <BlogCard key={b.id} blog={b} index={i} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

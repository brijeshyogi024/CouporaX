import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Tag } from "lucide-react";
import { useState } from "react";
import type { Company } from "@/data/companies";

export default function CompanyCard({ company, index = 0 }: { company: Company; index?: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      viewport={{ once: true }}
    >
      <Link
        to={`/company/${company.slug}`}
        className="group block bg-card rounded-2xl border border-border p-5 hover:shadow-card-glow hover:-translate-y-1 transition-all duration-300 h-full"
      >
        <div className="flex items-center gap-4 mb-3">
          <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center text-2xl overflow-hidden shrink-0 border border-border">
            {!imgFailed ? (
              <img
                src={company.logoImage}
                alt={`${company.name} logo`}
                loading="lazy"
                className="w-full h-full object-contain p-1.5"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span aria-hidden>{company.logo}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-foreground truncate">{company.name}</h3>
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mt-1">
              {company.category}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{company.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-foreground font-medium">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              {company.rating}
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Tag className="w-3.5 h-3.5" />
              {company.couponCount} coupons
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </Link>
    </motion.div>
  );
}

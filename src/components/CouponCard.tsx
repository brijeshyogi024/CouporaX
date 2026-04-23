import { motion } from "framer-motion";
import { BadgeCheck, Copy, ExternalLink, Flame, Sparkles, Clock, AlertCircle, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { daysUntilExpiry, isExpired, type Coupon } from "@/data/coupons";
import { companies } from "@/data/companies";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trackClick } from "@/lib/tracking";

export default function CouponCard({ coupon, index = 0 }: { coupon: Coupon; index?: number }) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const expired = isExpired(coupon.validTill);
  const daysLeft = daysUntilExpiry(coupon.validTill);
  const expiringSoon = daysLeft !== null && daysLeft >= 0 && daysLeft <= 7;
  const companyRating = useMemo(
    () => companies.find((company) => company.slug === coupon.companySlug)?.rating ?? 4.2,
    [coupon.companySlug],
  );
  const tagLabel = coupon.isExclusive ? "Exclusive" : coupon.isNewUser ? "New" : coupon.isVerified ? "Verified" : coupon.tag;
  const isTrending = coupon.tag === "Trending" || coupon.tag === "Limited Time";

  const handleShowCode = () => {
    if (!coupon.code || expired) return;
    setRevealed(true);
    navigator.clipboard
      .writeText(coupon.code)
      .then(() => {
        setCopied(true);
        toast({ title: "Code Copied! 🎉", description: `Coupon code ${coupon.code} has been copied to clipboard.` });
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        toast({ title: "Copy failed", description: "Please copy the code manually.", variant: "destructive" });
      });
  };

  const handleGetDeal = () => {
    if (expired) {
      toast({ title: "Deal Expired", description: "This offer is no longer available.", variant: "destructive" });
      return;
    }

    // Affiliate tracking and UTM parameters
    const dealSlug = coupon.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const affiliateUrl = new URL(coupon.dealUrl);
    affiliateUrl.searchParams.append('utm_source', 'website');
    affiliateUrl.searchParams.append('utm_medium', 'affiliate');
    affiliateUrl.searchParams.append('utm_campaign', dealSlug);

    const finalUrl = affiliateUrl.toString();
    
    // Track click via API (simulated)
    trackClick(coupon.id, coupon.title, finalUrl);

    window.open(finalUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      viewport={{ once: true }}
      className="group flex h-full flex-col rounded-xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-glow"
    >
      <div className="flex h-full flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{coupon.companyName}</p>
              {isTrending && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                  <Flame className="h-3 w-3" /> {coupon.tag === "Limited Time" ? "Limited" : "Trending"}
                </span>
              )}
            </div>
            <h3 className="font-heading text-xl font-semibold leading-tight text-foreground">{coupon.title}</h3>
          </div>
          <div className="rounded-lg bg-secondary px-3 py-2 text-right shadow-sm">
            <p className="text-lg font-bold text-secondary-foreground">{coupon.discount}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge className="gap-1 rounded-md px-3 py-1 text-[11px] uppercase tracking-wide">
            {tagLabel === "Exclusive" && <Sparkles className="h-3 w-3" />}
            {tagLabel === "Verified" && <BadgeCheck className="h-3 w-3" />}
            {tagLabel}
          </Badge>
          <Badge variant="secondary" className="rounded-md px-3 py-1 text-[11px] uppercase tracking-wide">
            {coupon.category}
          </Badge>
        </div>

        <p className="flex-1 text-sm leading-6 text-muted-foreground">{coupon.description}</p>

        <div className="grid gap-3 rounded-lg border border-border/70 bg-muted/40 p-4 text-sm sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Company</p>
            <p className="font-medium text-foreground">{coupon.companyName}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Rating</p>
            <p className="inline-flex items-center gap-1 font-medium text-foreground">
              <Star className="h-4 w-4 fill-secondary text-secondary" />
              {companyRating.toFixed(1)}
            </p>
          </div>
          <div className="space-y-1 sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Expiry</p>
            {expired ? (
              <p className="inline-flex items-center gap-1 font-medium text-destructive">
                <AlertCircle className="h-4 w-4" /> Expired
              </p>
            ) : expiringSoon ? (
              <p className="inline-flex items-center gap-1 font-medium text-primary">
                <Clock className="h-4 w-4" /> {daysLeft === 0 ? "Ends today" : `${daysLeft} days left`}
              </p>
            ) : (
              <p className="inline-flex items-center gap-1 font-medium text-foreground">
                <Clock className="h-4 w-4 text-muted-foreground" /> {coupon.validTill}
              </p>
            )}
          </div>
        </div>

        {coupon.code ? (
          <div className="flex gap-3">
            <Button
              onClick={handleShowCode}
              variant={revealed ? "default" : "secondary"}
              className="h-11 flex-1 rounded-xl px-4 font-semibold"
            >
              <Copy className="h-4 w-4" />
              {revealed ? (copied ? "Copied!" : coupon.code) : "Show Code"}
            </Button>
            <Button onClick={handleGetDeal} className="h-11 rounded-xl px-4" aria-label="Get deal">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button onClick={handleGetDeal} className="h-11 w-full rounded-xl px-4 font-semibold">
            Get Deal <ExternalLink className="h-4 w-4" />
          </Button>
        )}
      </div>
    </motion.article>
  );
}


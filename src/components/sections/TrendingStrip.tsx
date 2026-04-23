import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { coupons } from "@/data/coupons";

export default function TrendingStrip() {
  const trending = coupons
    .filter((c) => c.tag === "Trending" || c.isExclusive)
    .slice(0, 12);

  if (trending.length === 0) return null;

  // Duplicate for seamless infinite marquee
  const items = [...trending, ...trending];

  return (
    <section className="border-y border-border bg-muted/40 py-3 overflow-hidden" aria-label="Trending deals ticker">
      <div className="flex items-center gap-4">
        <div className="shrink-0 inline-flex items-center gap-1.5 px-4 text-xs font-bold uppercase tracking-wider text-primary">
          <Flame className="w-4 h-4 animate-pulse" /> Trending Now
        </div>
        <div className="flex-1 overflow-hidden relative">
          <motion.div
            className="flex gap-8 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {items.map((c, i) => (
              <span key={`${c.id}-${i}`} className="text-sm text-foreground/80">
                <span className="font-semibold text-primary">{c.discount}</span>
                <span className="text-muted-foreground"> on </span>
                <span className="font-medium">{c.title}</span>
                <span className="text-muted-foreground"> · {c.companyName}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
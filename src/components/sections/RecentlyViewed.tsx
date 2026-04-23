import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";

export default function RecentlyViewed({ excludeId, excludeType }: { excludeId?: string; excludeType?: string }) {
  const { items } = useRecentlyViewed();
  const filtered = items.filter((i) => !(i.id === excludeId && i.type === excludeType));
  if (filtered.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12" aria-label="Recently viewed">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-primary" />
        <h2 className="font-heading text-2xl font-bold text-foreground">Recently Viewed</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {filtered.map((item) => (
          <Link
            key={`${item.type}-${item.id}`}
            to={item.url}
            className="group block bg-card border border-border rounded-xl p-4 hover:shadow-card-glow hover:-translate-y-0.5 transition-all"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-primary mb-1.5">{item.type}</p>
            <p className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {item.title}
            </p>
            {item.subtitle && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{item.subtitle}</p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
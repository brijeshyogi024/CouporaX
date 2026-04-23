import { useCallback, useEffect, useState } from "react";

const KEY = "tdc:recently-viewed";
const MAX = 6;

export interface RecentItem {
  type: "company" | "blog" | "coupon";
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  url: string;
  viewedAt: number;
}

const read = (): RecentItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX) : [];
  } catch {
    return [];
  }
};

export function useRecentlyViewed() {
  const [items, setItems] = useState<RecentItem[]>([]);

  useEffect(() => {
    setItems(read());
  }, []);

  const track = useCallback((item: Omit<RecentItem, "viewedAt">) => {
    if (typeof window === "undefined") return;
    const current = read().filter((i) => !(i.type === item.type && i.id === item.id));
    const next = [{ ...item, viewedAt: Date.now() }, ...current].slice(0, MAX);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
    setItems(next);
  }, []);

  return { items, track };
}
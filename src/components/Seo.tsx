import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const upsertMeta = (selector: string, attr: string, value: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export default function Seo({ title, description, keywords, canonical, type = "website", jsonLd }: SeoProps) {
  useEffect(() => {
    const safeTitle = title.length > 70 ? title.slice(0, 67) + "…" : title;
    const safeDesc = description.length > 170 ? description.slice(0, 167) + "…" : description;
    document.title = safeTitle;

    upsertMeta('meta[name="description"]', "name", "description", safeDesc);
    if (keywords) {
      upsertMeta('meta[name="keywords"]', "name", "keywords", keywords);
    }
    upsertMeta('meta[property="og:title"]', "property", "og:title", safeTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", safeDesc);
    upsertMeta('meta[property="og:type"]', "property", "og:type", type);
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", safeTitle);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", safeDesc);

    const url = canonical ?? (typeof window !== "undefined" ? window.location.href : "");
    if (url) {
      upsertLink("canonical", url);
      upsertMeta('meta[property="og:url"]', "property", "og:url", url);
    }

    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      if (script && script.parentNode) script.parentNode.removeChild(script);
    };
  }, [title, description, keywords, canonical, type, jsonLd]);

  return null;
}
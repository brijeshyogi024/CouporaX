import { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import CouponCard from "@/components/CouponCard";
import BlogCard from "@/components/BlogCard";
import RecentlyViewed from "@/components/sections/RecentlyViewed";
import Newsletter from "@/components/sections/Newsletter";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";
import { blogs } from "@/data/blogs";
import { coupons } from "@/data/coupons";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Sparkles, User, Share2 } from "lucide-react";


export default function BlogDetail() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);
  const { track } = useRecentlyViewed();

  const recommendedCoupons = useMemo(() => {
    if (!blog) return [];
    const cat = blog.category.toLowerCase();
    const matches = coupons.filter((c) => {
      const t = `${c.category} ${c.title}`.toLowerCase();
      if (cat.includes("flight")) return /flight/.test(t);
      if (cat.includes("hotel")) return /hotel/.test(t);
      if (cat.includes("bus")) return /bus/.test(t);
      if (cat.includes("family") || cat.includes("destination")) return /package|holiday/.test(t);
      if (cat.includes("international")) return /international|intl/.test(t);
      return c.isExclusive;
    });
    return matches.slice(0, 3);
  }, [blog]);

  const relatedPosts = useMemo(() => {
    if (!blog) return [];
    return blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);
  }, [blog]);

  useEffect(() => {
    if (blog) {
      track({
        type: "blog",
        id: blog.id,
        slug: blog.slug,
        title: blog.title,
        subtitle: blog.category,
        url: `/blog/${blog.slug}`,
      });
    }
  }, [blog, track]);

  if (!blog) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Blog Post Not Found</h1>
          <Link to="/blogs" className="text-primary hover:underline">← Back to Blog</Link>
        </div>
      </Layout>
    );
  }

  // Simple markdown-like rendering
  const renderTextWithLinks = (text: string) => {
    const parts = text.split(/\[(.*?)\]\((.*?)\)/g);
    if (parts.length === 1) return text;
    
    const elements = [];
    for (let i = 0; i < parts.length; i += 3) {
      if (parts[i]) elements.push(<span key={`text-${i}`}>{parts[i]}</span>);
      if (i + 1 < parts.length) {
        const linkText = parts[i + 1];
        const linkUrl = parts[i + 2];
        const isInternal = linkUrl.startsWith("/");
        const className = "relative hover:-top-[1px] transition-all duration-300 text-green-600 hover:text-green-700 hover:underline cursor-pointer inline-block font-medium";
        if (isInternal) {
          elements.push(<Link key={`link-${i}`} to={linkUrl} className={className}>{linkText}</Link>);
        } else {
          elements.push(<a key={`link-${i}`} href={linkUrl} className={className} target="_blank" rel="noopener noreferrer">{linkText}</a>);
        }
      }
    }
    return elements;
  };

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("# ")) return <h1 key={i} className="font-heading text-3xl md:text-4xl font-bold mb-6 mt-8">{line.slice(2)}</h1>;
      if (line.startsWith("## ")) return <h2 key={i} className="font-heading text-2xl font-bold mb-4 mt-8 text-foreground">{line.slice(3)}</h2>;
      if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold mb-2">{renderTextWithLinks(line.slice(2, -2))}</p>;
      if (line.startsWith("- ")) return <li key={i} className="mb-1 text-muted-foreground">{renderTextWithLinks(line.slice(2))}</li>;
      if (line.trim() === "") return <div key={i} className="h-3" />;
      if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) return <p key={i} className="text-sm text-muted-foreground italic mb-2">{renderTextWithLinks(line.slice(1, -1))}</p>;
      return <p key={i} className="text-muted-foreground leading-relaxed mb-3">{renderTextWithLinks(line)}</p>;
    });
  };

  return (
    <Layout>
      {blog && (
        <Seo
          title={`${blog.title} | CouporaX`}
          description={blog.excerpt}
          type="article"
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blog.title,
            description: blog.excerpt,
            author: { "@type": "Person", name: blog.author },
            datePublished: blog.date,
          }}
        />
      )}
      <article className="container mx-auto px-4 py-16 max-w-3xl">
        <nav className="flex text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><span className="mx-2">/</span></li>
            <li><Link to="/blogs" className="hover:text-primary transition-colors">Blogs</Link></li>
            <li><span className="mx-2">/</span></li>
            <li className="text-foreground font-medium truncate max-w-[200px] md:max-w-none" aria-current="page">{blog.title}</li>
          </ol>
        </nav>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">{blog.category}</span>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-6 mb-6">
            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {blog.author}</span>
            <span>{blog.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
          </div>

          <div className="mb-8 flex items-center gap-4">
            <button 
              onClick={() => window.open(`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&description=${encodeURIComponent(blog.title)}`, '_blank')}
              className="inline-flex items-center gap-2 bg-[#E60023] text-white px-4 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
            >
              <Share2 className="w-4 h-4" /> Pin on Pinterest
            </button>
          </div>

          <div className="relative group rounded-3xl overflow-hidden mb-12">
            <div className="aspect-video bg-muted flex items-center justify-center text-6xl">
              {blog.image}
            </div>
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <button 
                onClick={() => window.open(`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&description=${encodeURIComponent(blog.title)}`, '_blank')}
                className="bg-[#E60023] text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all"
               >
                 <Share2 className="w-4 h-4" /> Pin this image
               </button>
            </div>
          </div>

          <div className="prose-custom">
            {renderContent(blog.content)}
          </div>


        </motion.div>
      </article>

      {recommendedCoupons.length > 0 && (
        <section className="container mx-auto px-4 pb-12">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-2xl font-bold text-foreground">Recommended Deals for This Topic</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendedCoupons.map((c, i) => (
              <CouponCard key={c.id} coupon={c} index={i} />
            ))}
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="container mx-auto px-4 pb-12">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((b, i) => (
              <BlogCard key={b.id} blog={b} index={i} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed excludeId={blog.id} excludeType="blog" />
      <Newsletter />
    </Layout>
  );
}

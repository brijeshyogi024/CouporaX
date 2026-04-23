import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import type { Blog } from "@/data/blogs";

export default function BlogCard({ blog, index = 0 }: { blog: Blog; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      viewport={{ once: true }}
    >
      <Link
        to={`/blogs/${blog.slug}`}
        className="group block h-full bg-card rounded-xl border border-border overflow-hidden hover:shadow-card-glow hover:-translate-y-1 transition-all duration-300"
      >
        <div className="p-5">
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
            <span className="bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-full">
              {blog.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {blog.readTime}
            </span>
          </div>
          <h3 className="font-heading font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {blog.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{blog.excerpt}</p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{blog.author} · {blog.date}</span>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

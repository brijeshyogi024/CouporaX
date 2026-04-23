import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blogs";
import { motion } from "framer-motion";
import Seo from "@/components/Seo";
import Newsletter from "@/components/sections/Newsletter";

export default function Blogs() {
  return (
    <Layout>
      <Seo
        title="Travel Blog — Tips, Guides & Money-Saving Hacks"
        description="Expert travel guides, booking hacks and destination tips. Learn how to save thousands on flights, hotels and holiday packages in India."
      />
      <div className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-3">
            Travel <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Tips, guides, and insights to help you travel smarter and save more.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, i) => (
            <BlogCard key={blog.id} blog={blog} index={i} />
          ))}
        </div>
      </div>
      <Newsletter />
    </Layout>
  );
}

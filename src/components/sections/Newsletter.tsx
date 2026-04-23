import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const emailSchema = z.string().trim().email({ message: "Enter a valid email address" }).max(255);

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast({ title: "Invalid email", description: result.error.issues[0].message, variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast({ title: "You're subscribed! 🎉", description: "Fresh travel deals will land in your inbox weekly." });
      setEmail("");
      setLoading(false);
    }, 600);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="container mx-auto px-4 py-16"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-12">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-4">
              <Mail className="w-3.5 h-3.5" /> Newsletter
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Get exclusive deals in your inbox
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Join 25,000+ smart travelers receiving handpicked flight, hotel & holiday offers every week. No spam, unsubscribe anytime.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={255}
              placeholder="you@example.com"
              aria-label="Email address"
              className="flex-1 bg-background border border-input rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-hero-gradient text-primary-foreground font-semibold px-6 py-3.5 rounded-xl hover:shadow-float transition disabled:opacity-60"
            >
              <Send className="w-4 h-4" /> {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
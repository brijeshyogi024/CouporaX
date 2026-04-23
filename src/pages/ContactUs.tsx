import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Send, Phone, Clock, Globe, Sparkles } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import Seo from "@/components/Seo";

const contactMethods = [
  { icon: Mail, title: "Email Us", detail: "hello@couporax.online", color: "from-emerald-400 to-green-500" },
  { icon: Phone, title: "Call Us", detail: "Not Available", color: "from-yellow-400 to-amber-500" },
  { icon: Clock, title: "Working Hours", detail: "Mon-Fri, 9AM-6PM IST", color: "from-lime-400 to-emerald-500" },
  { icon: MapPin, title: "Visit Us", detail: "New Delhi, India", color: "from-teal-400 to-green-500" },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast({ title: "Please check your input", description: result.error.issues[0].message, variant: "destructive" });
      return;
    }
    toast({ title: "Message sent! 🎉", description: "We'll get back to you within 24 hours." });
    setSubmitted(true);
  };

  return (
    <Layout>
      <Seo
        title="Contact CouporaX — Get In Touch"
        description="Questions about travel coupons or partnerships? Email hello@couporax.online. We reply within 24 hours."
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        {/* Animated background blobs */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">We'd love to hear from you</span>
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-4">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Questions about deals? Partnership opportunities? Or just want to say hello? Drop us a line!
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20 max-w-6xl">
        {/* Contact Methods - Floating Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 -mt-8"
        >
          {contactMethods.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group relative bg-card border border-border rounded-2xl p-6 text-center cursor-default overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1 text-sm md:text-base">{item.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground">{item.detail}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Illustration / Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-2 flex flex-col justify-center"
          >
            <div className="relative">
              {/* Decorative floating elements */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-4 w-20 h-20 bg-primary/10 rounded-2xl border border-primary/20 flex items-center justify-center"
              >
                <Globe className="w-8 h-8 text-primary/60" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent/20 rounded-full border border-accent/30 flex items-center justify-center"
              >
                <MessageCircle className="w-6 h-6 text-accent-foreground/40" />
              </motion.div>

              <div className="bg-gradient-to-br from-primary/5 to-accent/10 border border-border rounded-3xl p-8 md:p-10">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Let's Start a Conversation
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Whether you're a travel company looking to list your deals, a blogger seeking collaboration, or a traveler with questions — we're here to help.
                </p>

                <div className="space-y-5">
                  {[
                    { emoji: "🤝", title: "Partnerships", desc: "Collaborate with us to reach millions of travelers" },
                    { emoji: "💡", title: "Suggestions", desc: "Help us improve with your valuable feedback" },
                    { emoji: "🎯", title: "Advertise", desc: "Promote your travel brand to our audience" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.15 }}
                      className="flex items-start gap-4"
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <div>
                        <h4 className="font-heading font-semibold text-foreground text-sm">{item.title}</h4>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-3xl p-12 md:p-16 text-center h-full flex flex-col items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6"
                >
                  <Send className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="font-heading text-3xl font-bold text-foreground mb-3">Message Sent! 🎉</h3>
                <p className="text-muted-foreground max-w-md">
                  Thank you for reaching out! Our team will review your message and get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm text-primary hover:underline font-medium"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-3xl p-8 md:p-10 space-y-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-hero-gradient flex items-center justify-center">
                    <Send className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">Send a Message</h3>
                    <p className="text-xs text-muted-foreground">Fill out the form and we'll respond promptly</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                    { name: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                  ].map((field) => (
                    <div key={field.name} className="relative">
                      <label className="block text-sm font-medium text-foreground mb-2">{field.label}</label>
                      <input
                        required
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.name as "name" | "email"]}
                        onChange={(e) => setForm((f) => ({ ...f, [field.name]: e.target.value }))}
                        maxLength={field.name === "email" ? 255 : 100}
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        className={`w-full bg-background border rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                          focused === field.name ? "border-primary shadow-lg shadow-primary/10" : "border-input"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <input
                    required
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    maxLength={200}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    className={`w-full bg-background border rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                      focused === "subject" ? "border-primary shadow-lg shadow-primary/10" : "border-input"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us what's on your mind..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    maxLength={1000}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className={`w-full bg-background border rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none ${
                      focused === "message" ? "border-primary shadow-lg shadow-primary/10" : "border-input"
                    }`}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-hero-gradient text-primary-foreground font-semibold px-8 py-4 rounded-xl hover:shadow-float transition-all flex items-center justify-center gap-2 text-base"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.button>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting, you agree to our{" "}
                  <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Bottom FAQ-style section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 text-center"
        >
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Quick answers to common queries
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { q: "How do I use a coupon?", a: "Simply click 'Copy Code' on any deal, then paste it at checkout on the travel site." },
              { q: "Are the deals verified?", a: "Yes! Our team manually verifies every coupon and deal before listing it." },
              { q: "Can I list my company?", a: "Absolutely! Reach out via the form above and we'll get you started." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-2xl p-6 text-left"
              >
                <h4 className="font-heading font-semibold text-foreground mb-2 text-sm">{faq.q}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

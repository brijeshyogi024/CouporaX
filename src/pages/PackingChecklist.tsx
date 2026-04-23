import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { CheckSquare, Luggage, Shirt, Tablet } from "lucide-react";

export default function PackingChecklist() {
  const categories = [
    {
      title: "Essential Documents",
      icon: CheckSquare,
      items: ["Passport/Visa", "Travel Insurance", "Flight Tickets", "Hotel Confirmations", "Driver's License"]
    },
    {
      title: "Clothing Basics",
      icon: Shirt,
      items: ["5-7 pairs of socks", "5-7 pairs of underwear", "2-3 pairs of pants/jeans", "5-7 shirts/tops", "1 jacket/cardigan", "Swimwear"]
    },
    {
      title: "Electronics",
      icon: Tablet,
      items: ["Universal Adapter", "Phone Charger", "Power Bank", "Headphones", "Camera + Memory Cards"]
    }
  ];

  return (
    <Layout>
      <Seo 
        title="The Ultimate Travel Packing Checklist | CouporaX"
        description="Never forget an essential item again. Use our comprehensive travel packing checklist to prepare for your next holiday with ease."
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 text-center">
            The Ultimate <span className="text-gradient">Packing Checklist</span>
          </h1>
          
          <img 
            src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=1000" 
            alt="Packing" 
            className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl"
          />

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed mb-12">
            <p>
              Packing can be one of the most stressful parts of traveling. Whether you're heading to a tropical beach or a snowy mountain, being prepared is key. Our comprehensive checklist ensures you have everything you need without overpacking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border p-6 rounded-3xl shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <cat.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <div className="w-4 h-4 border border-primary rounded" /> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Luggage className="text-primary" /> Top Packing Hacks
              </h2>
              <div className="grid gap-6">
                <div className="bg-secondary/30 p-6 rounded-2xl">
                  <h4 className="font-bold text-foreground mb-2">1. Roll, Don't Fold</h4>
                  <p className="text-sm">Rolling your clothes saves significantly more space than folding them and helps prevent wrinkles.</p>
                </div>
                <div className="bg-secondary/30 p-6 rounded-2xl">
                  <h4 className="font-bold text-foreground mb-2">2. Use Packing Cubes</h4>
                  <p className="text-sm">Categorize your items (tops, bottoms, electronics) into separate cubes to keep your suitcase organized.</p>
                </div>
                <div className="bg-secondary/30 p-6 rounded-2xl">
                  <h4 className="font-bold text-foreground mb-2">3. Wear Your Bulkiest Items</h4>
                  <p className="text-sm">Save space in your bag by wearing your heaviest coat and boots on the plane.</p>
                </div>
              </div>
            </section>

            <section className="bg-primary/5 p-8 rounded-3xl border border-primary/10 mt-12 text-center">
              <h2 className="text-2xl font-bold text-primary mb-2">Ready to Go?</h2>
              <p className="text-foreground">
                Double-check your documents, weigh your bag, and get ready for an amazing trip!
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

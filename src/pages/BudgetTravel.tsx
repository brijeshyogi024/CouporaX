import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { Banknote, CreditCard, PieChart, Wallet } from "lucide-react";

export default function BudgetTravel() {
  return (
    <Layout>
      <Seo 
        title="Budget Travel Guide: See the World for Less | CouporaX"
        description="Learn how to travel the world on a budget. Find cheap flights, affordable accommodation, and money-saving hacks for your next trip."
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 text-center">
            Budget <span className="text-gradient">Travel Guide</span>
          </h1>
          
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000" 
            alt="Budget Travel" 
            className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl"
          />

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Banknote className="text-primary" /> 1. Travel During the Off-Season
              </h2>
              <p>
                The easiest way to save money is to travel when others aren't. "Shoulder season" (the period between peak and off-peak) offers the best balance of good weather and lower prices. You'll find significantly cheaper flights and accommodation, and you won't have to fight through crowds at major attractions.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Wallet className="text-primary" /> 2. Eat Like a Local
              </h2>
              <p>
                Avoid restaurants in major tourist squares—they are almost always overpriced and mediocre. Instead, head a few streets back or find local markets. Street food is not only delicious and authentic but also incredibly affordable. Many cities also have "menu of the day" options for lunch which provide a full meal for a fraction of the dinner price.
              </p>
            </section>

            <section className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary mb-4">Budget Hack: Use Coupon Codes</h2>
              <p className="text-foreground">
                Before booking anything, always check for coupon codes. Platforms like CouporaX offer verified discounts for flights, hotels, and tours. Even a 10% saving can add up to hundreds of dollars over a long trip.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <CreditCard className="text-primary" /> 3. Optimize Your Transportation
              </h2>
              <p>
                Public transport is your best friend. Instead of taking taxis or Ubers, learn the local metro, bus, or train systems. For longer distances, consider budget airlines or overnight trains and buses—which also save you the cost of a night's accommodation!
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <PieChart className="text-primary" /> 4. Free Walking Tours
              </h2>
              <p>
                Most major cities offer "free" walking tours where you simply tip the guide at the end. These are fantastic for getting your bearings, learning local history, and meeting other budget-conscious travelers. Many museums also have free entry days or specific hours—do your research beforehand!
              </p>
            </section>

            <div className="pt-10 text-center">
              <p className="text-xl font-medium text-foreground italic">
                "Travel is the only thing you buy that makes you richer."
              </p>
              <p className="mt-4">
                Budget travel isn't about deprivation; it's about making smart choices so you can travel more often and for longer. Start planning your affordable adventure today!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { Globe, Plane, Search, Ticket } from "lucide-react";

export default function BookingHacks() {
  return (
    <Layout>
      <Seo 
        title="Pro Booking Hacks: Save Money on Flights & Hotels | CouporaX"
        description="Master the art of travel booking. Learn the best times to book flights, how to find error fares, and hotel booking secrets that save you thousands."
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 text-center">
            Pro <span className="text-gradient">Booking Hacks</span>
          </h1>
          
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&q=80&w=1000" 
            alt="Booking Hacks" 
            className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl"
          />

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Search className="text-primary" /> 1. Use Incognito Mode
              </h2>
              <p>
                Many travel websites track your cookies and increase prices if you search for the same route multiple times. Always use "Incognito" or "Private Browsing" mode when searching for flights and hotels to ensure you are seeing the lowest possible price.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Ticket className="text-primary" /> 2. The 24-Hour Rule
              </h2>
              <p>
                In many countries (like the US), airlines are required to provide a full refund if you cancel within 24 hours of booking, as long as the flight is at least a week away. Use this to your advantage: if you see a great deal, book it immediately and spend the next 24 hours confirming your plans.
              </p>
            </section>

            <section className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary mb-4">Ultimate Hack: Error Fares</h2>
              <p className="text-foreground">
                Sometimes airlines make mistakes—misplacing a decimal point or forgetting a fuel surcharge. These "error fares" can result in international flights for under $100. Follow deal sites and set alerts for specific routes to catch these rare opportunities.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Globe className="text-primary" /> 3. Book on a VPN
              </h2>
              <p>
                Prices can vary based on where you are booking from. Using a VPN to change your location to a lower-income country or the home country of the airline can sometimes reveal significantly cheaper prices.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Plane className="text-primary" /> 4. Book Mid-Week
              </h2>
              <p>
                Statistical data shows that Tuesday and Wednesday are generally the cheapest days to fly. Avoid Friday and Sunday travel if you want to save money. Similarly, booking your flights 1-3 months in advance for domestic and 2-8 months for international is usually the sweet spot.
              </p>
            </section>

            <div className="pt-10 border-t border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4 text-center">Ready to book your next trip?</h3>
              <p className="text-center">
                Combine these hacks with the coupon codes found on CouporaX to maximize your savings!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

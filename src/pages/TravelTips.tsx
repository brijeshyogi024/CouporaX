import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { Compass, Lightbulb, Map, ShieldCheck } from "lucide-react";

export default function TravelTips() {
  return (
    <Layout>
      <Seo 
        title="Expert Travel Tips for Your Next Adventure | CouporaX"
        description="Discover the best travel tips and tricks to make your journey smoother, safer, and more enjoyable. From planning to arrival, we've got you covered."
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 text-center">
            Expert <span className="text-gradient">Travel Tips</span>
          </h1>
          
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1000" 
            alt="Travel Planning" 
            className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl"
          />

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-8">
            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Compass className="text-primary" /> 1. Plan Your Route, But Stay Flexible
              </h2>
              <p>
                The secret to a great trip is finding the perfect balance between planning and spontaneity. While it's important to have your flights and first few nights of accommodation booked, leaving gaps in your itinerary allows for unexpected adventures. You might meet fellow travelers who recommend a hidden gem, or find a local festival you didn't know about.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <ShieldCheck className="text-primary" /> 2. Safety First: Documents and Insurance
              </h2>
              <p>
                Never travel without insurance. It might seem like an unnecessary expense until you need it. From flight cancellations to medical emergencies, having coverage provides peace of mind. Additionally, always keep digital copies of your passport, visas, and insurance documents in a secure cloud storage like Google Drive or Dropbox.
              </p>
            </section>

            <section className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <h2 className="text-2xl font-bold text-primary mb-4">Pro Tip: The Power of Local Knowledge</h2>
              <p className="text-foreground">
                Don't rely solely on guidebooks. Talk to locals, hotel staff, and even taxi drivers. Ask them where they like to eat and what their favorite spots in the city are. You'll often find the most authentic experiences far away from the tourist traps.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Map className="text-primary" /> 3. Learn Basic Local Phrases
              </h2>
              <p>
                Learning how to say "Hello," "Please," "Thank you," and "Where is the bathroom?" in the local language goes a long way. Locals appreciate the effort, and it can open doors to better service and more meaningful interactions. It's a sign of respect for the culture you are visiting.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Lightbulb className="text-primary" /> 4. Pack Light and Smart
              </h2>
              <p>
                The golden rule of packing: lay out everything you think you need, then take away half. Most travelers overpack. Choose versatile clothing that can be layered and mixed-and-matched. Remember, you can almost always do laundry or buy essentials at your destination.
              </p>
            </section>

            <div className="pt-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">Conclusion</h3>
              <p>
                Travel is about expanding your horizons and stepping out of your comfort zone. By following these tips, you'll be better prepared for the challenges and more open to the rewards of exploring our beautiful planet. Safe travels!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

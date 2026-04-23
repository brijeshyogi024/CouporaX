import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Plane } from "lucide-react";
import { Button } from "./ui/button";

export default function DealsPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = localStorage.getItem("hasSeenDealsPopup");
      if (!hasSeenPopup) {
        setIsOpen(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("hasSeenDealsPopup", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(handleClose, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl overflow-hidden"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="hidden md:block relative bg-hero-gradient p-10 flex flex-col justify-center text-primary-foreground">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Plane className="w-32 h-32 rotate-45" />
                </div>
                <div className="relative z-10">
                  <Sparkles className="w-10 h-10 mb-4" />
                  <h3 className="text-2xl font-bold font-heading mb-2">Save Big!</h3>
                  <p className="text-primary-foreground/80 text-sm">Join 10,000+ travelers getting exclusive deals every week.</p>
                </div>
              </div>

              <div className="p-8 md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">You're In!</h4>
                    <p className="text-sm text-muted-foreground">Check your inbox for the latest travel hacks.</p>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold font-heading mb-4">Get Secret <span className="text-gradient">Deals</span></h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      Sign up for our newsletter and get the hottest travel coupons delivered straight to your inbox.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <input
                        type="email"
                        placeholder="your@email.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <Button className="w-full h-12 rounded-xl bg-hero-gradient font-bold" type="submit">
                        Claim My Deals
                      </Button>
                      <p className="text-[10px] text-center text-muted-foreground">
                        By subscribing, you agree to our Privacy Policy. No spam, ever.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

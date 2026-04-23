import { motion } from "framer-motion";

const elements = [
  { emoji: "✈️", size: "text-4xl", x: "10%", y: "20%", delay: 0 },
  { emoji: "🏨", size: "text-3xl", x: "80%", y: "15%", delay: 1 },
  { emoji: "🌴", size: "text-5xl", x: "85%", y: "60%", delay: 0.5 },
  { emoji: "🎫", size: "text-3xl", x: "15%", y: "70%", delay: 1.5 },
  { emoji: "🧳", size: "text-4xl", x: "70%", y: "80%", delay: 0.8 },
  { emoji: "🗺️", size: "text-3xl", x: "5%", y: "45%", delay: 2 },
  { emoji: "⛱️", size: "text-4xl", x: "90%", y: "35%", delay: 1.2 },
];

export default function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className={`absolute ${el.size} opacity-20`}
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -30, -15, -25, 0],
            rotate: [0, 5, -3, 4, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
        >
          {el.emoji}
        </motion.div>
      ))}
      {/* Gradient orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-primary/10 blur-3xl"
        style={{ left: "20%", top: "30%" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-60 h-60 rounded-full bg-accent/10 blur-3xl"
        style={{ right: "10%", top: "50%" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
      />
    </div>
  );
}

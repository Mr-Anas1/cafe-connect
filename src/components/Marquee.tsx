import { Coffee } from "lucide-react";

const items = ["DOPPIO", "GALAO", "CAPPUCCINO", "MOCHA", "LATTE", "CORTADO", "ESPRESSO", "AMERICANO"];

const Marquee = () => {
  return (
    <div className="bg-secondary/50 backdrop-blur-sm py-4 overflow-hidden border-y border-border relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-warm-amber/5" />
      <div className="animate-marquee flex whitespace-nowrap relative z-10">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-3 mx-6 text-foreground font-serif text-lg font-semibold tracking-wider hover:text-primary hover:scale-110 transition-all duration-300 cursor-pointer group">
            <Coffee className="w-5 h-5 text-primary group-hover:animate-pulse group-hover:rotate-12 transition-transform" />
            <span className="group-hover:text-gradient transition-all">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

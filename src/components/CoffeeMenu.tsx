import { Star, Plus } from "lucide-react";
import coffeeLatte from "@/assets/coffee-latte.jpg";
import coffeeCappuccino from "@/assets/coffee-cappuccino.jpg";
import coffeeCortado from "@/assets/coffee-cortado.jpg";
import coffeeDoppio from "@/assets/coffee-doppio.jpg";

const coffees = [
  { name: "Doppio", image: coffeeDoppio, rating: 4.7, volume: "60 ml", price: "$4.50" },
  { name: "Caffè Latte", image: coffeeLatte, rating: 4.5, volume: "160 ml", price: "$5.60" },
  { name: "Cappuccino", image: coffeeCappuccino, rating: 4.6, volume: "160 ml", price: "$5.50" },
  { name: "Cortado", image: coffeeCortado, rating: 4.8, volume: "120 ml", price: "$4.75" },
];

const CoffeeMenu = () => {
  return (
    <section id="coffee" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-warm-amber/3" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-between mb-12">
          <div className="animate-slide-in-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              OUR <span className="text-gradient">COFFEE</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              There's always room for coffee. It's not just coffee, it's an experience. Life is better with coffee.
            </p>
          </div>
          <div className="hidden md:flex gap-2 animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-primary/10 hover-scale transition-all">
              ←
            </button>
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:bg-primary/10 hover-scale transition-all">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {coffees.map((coffee, index) => (
            <div
              key={coffee.name}
              className="coffee-card animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden relative group">
                <img
                  src={coffee.image}
                  alt={coffee.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={512}
                  height={512}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {coffee.rating} ⭐
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{coffee.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3.5 h-3.5 fill-primary text-primary group-hover:animate-pulse" />
                  <span className="text-xs text-muted-foreground">{coffee.rating}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Volume: {coffee.volume}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-foreground font-semibold">{coffee.price}</span>
                  <button className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:scale-110 hover:shadow-lg transition-all hover:rotate-90 duration-300">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoffeeMenu;

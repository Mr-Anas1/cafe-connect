import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-bold text-foreground tracking-wide hover-scale">
          LARA <span className="text-gradient">COFFEE</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Stories", "Coffee", "Equipment", "Store"].map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link text-sm font-medium text-muted-foreground hover:text-foreground animate-slide-in-left"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item}
            </a>
          ))}
          <a
            href="#order"
            className="btn-primary animate-slide-in-right"
            style={{ animationDelay: '0.4s' }}
          >
            Order Now
          </a>
        </div>

        <button
          className="md:hidden text-foreground hover-scale p-2 rounded-lg hover:bg-secondary transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-3 animate-slide-in-left">
          {["Stories", "Coffee", "Equipment", "Store"].map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors nav-link py-2"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#order"
            className="btn-primary text-center shimmer-bg"
            style={{ animationDelay: '0.2s' }}
            onClick={() => setIsOpen(false)}
          >
            Order Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

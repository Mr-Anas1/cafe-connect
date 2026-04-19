import { Coffee } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-warm-amber/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="animate-slide-in-left">
            <h3 className="font-serif text-xl font-bold text-foreground mb-4 flex items-center gap-2 hover-scale">
              <Coffee className="w-5 h-5 text-primary animate-pulse" />
              LARA <span className="text-gradient">COFFEE</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium coffee & creamery experience. Crafted with passion since day one.
            </p>
          </div>

          <div className="animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
            <h4 className="font-semibold text-foreground mb-4">OPENING HOURS</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="hover:text-foreground transition-colors">Monday - Friday</p>
              <p className="text-primary font-medium">7:00 AM - 9:00 PM</p>
              <p className="pt-2 hover:text-foreground transition-colors">Saturday - Sunday</p>
              <p className="text-primary font-medium">8:00 AM - 10:00 PM</p>
            </div>
          </div>

          <div className="animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            <h4 className="font-semibold text-foreground mb-4">COFFEE</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Espresso</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Cappuccino</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Latte</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Cold Brew</p>
            </div>
          </div>

          <div className="animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <h4 className="font-semibold text-foreground mb-4">ABOUT US</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Our Story</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Coffee Menu</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Life Menu</p>
              <p className="hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">Contact</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground animate-fade-in-up">
            © 2026 Lara Coffee & Creamery. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="nav-link hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="nav-link hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="nav-link hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

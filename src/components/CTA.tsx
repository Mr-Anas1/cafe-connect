import roastingImage from "@/assets/roasting.jpg";

const CTA = () => {
  return (
    <section id="order" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-warm-amber/5 animate-pulse-glow" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="relative rounded-3xl overflow-hidden hover-scale animate-fade-in-up">
          <img
            src={roastingImage}
            alt="Your perfect cup awaits"
            className="w-full h-80 md:h-96 object-cover hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/60 to-background/40 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center space-y-4 px-6 animate-slide-in-up">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                YOUR PERFECT <span className="text-gradient animate-pulse">CUP</span>
                <br />
                <span className="text-gradient">AWAITS</span>
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
                There's always room for coffee. It's not just coffee, it's an experience. Life is better with coffee.
              </p>
              <button className="btn-primary shimmer-bg mt-6 animate-scale-in" style={{ animationDelay: '0.6s' }}>
                Order Now
              </button>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
    </section>
  );
};

export default CTA;

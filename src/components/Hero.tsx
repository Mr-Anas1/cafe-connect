import heroImage from "@/assets/hero-barista.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-warm-amber/5 animate-pulse-glow" />
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-foreground animate-float inline-block hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-out hover:drop-shadow-[0_10px_20px_rgba(218,165,32,0.4)] cursor-default">
            EXPRESSO
            <br />
            <span className="text-gradient inline-block hover:scale-105 hover:-translate-y-1 transition-all duration-300 ml-2 md:ml-0">YOURSELF</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-md leading-relaxed animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            Pure Coffee, pure community, pure experience, because you can never have too much coffee in your life.
          </p>
          <div className="flex items-center gap-3 bg-secondary/80 backdrop-blur-sm rounded-full p-1.5 max-w-sm hover-glow animate-scale-in" style={{ animationDelay: '0.6s' }}>
            <input
              type="text"
              placeholder="Search Here"
              className="bg-transparent text-foreground placeholder:text-muted-foreground px-4 py-2 flex-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-full transition-all"
            />
            <button className="btn-primary shimmer-bg">
              Search
            </button>
          </div>
        </div>

        <div className="relative flex justify-center animate-float group max-w-sm mx-auto md:max-w-none">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-warm-amber/30 rounded-3xl blur-2xl animate-pulse opacity-60 group-hover:opacity-100 group-hover:blur-3xl transition-all duration-700 ease-out" />
          <div className="relative w-72 md:w-96 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out group-hover:-translate-y-4 group-hover:shadow-[0_20px_50px_rgba(218,165,32,0.3)] group-hover:ring-4 group-hover:ring-primary/40 z-10">
            <img
              src={heroImage}
              alt="Barista crafting latte art at Lara Coffee"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              width={800}
              height={1024}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-warm-amber/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

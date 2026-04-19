import roastingImage from "@/assets/roasting.jpg";

const roasts = [
  { name: "MEDIUM ROAST", desc: "Balanced flavor with mild acidity" },
  { name: "DARK ROAST", desc: "Bold, smoky with low acidity" },
  { name: "MEDIUM-DARK ROAST", desc: "Rich with bittersweet aftertaste" },
];

const Roasting = () => {
  return (
    <section id="equipment" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-l from-primary/5 via-transparent to-warm-amber/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden animate-slide-in-left hover-scale">
            <img
              src={roastingImage}
              alt="Coffee beans being roasted"
              className="w-full h-80 md:h-[400px] object-cover hover:scale-110 transition-transform duration-700"
              loading="lazy"
              width={1024}
              height={640}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
          </div>
          <div className="animate-slide-in-right">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
              OUR <span className="text-gradient">ROASTING</span>
            </h2>
            <div className="space-y-6">
              {roasts.map((roast, index) => (
                <div
                  key={roast.name}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card hover:bg-secondary hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-secondary to-primary/20 flex-shrink-0 overflow-hidden group-hover:scale-110 transition-transform">
                    <img
                      src={roastingImage}
                      alt={roast.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {roast.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 group-hover:text-foreground transition-colors">{roast.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roasting;

import { Star } from "lucide-react";

const reviews = [
  {
    name: "Jane Smith",
    rating: 5,
    text: "The coffee at this shop absolutely blew me away! It's rich, flavorful, and always brewed to perfection.",
  },
  {
    name: "Adam Simons",
    rating: 5,
    text: "The Coffee at Lara is absolutely really amazing. It's rich flavored and always brewed to perfection.",
  },
  {
    name: "Maria Chen",
    rating: 5,
    text: "Best coffee in town! The atmosphere is cozy and the baristas truly know their craft. Highly recommend!",
  },
];

const Reviews = () => {
  return (
    <section id="stories" className="py-20 bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-warm-amber/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-between mb-12">
          <div className="animate-slide-in-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              CUSTOMER <span className="text-gradient">REVIEWS</span>
            </h2>
          </div>
          <p className="hidden md:block text-muted-foreground max-w-xs text-sm animate-slide-in-right">
            There's always room for coffee. It's not just coffee, it's an experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="coffee-card animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coffee-medium to-coffee-dark flex items-center justify-center font-serif text-lg text-foreground font-bold group-hover:scale-110 transition-transform">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{review.name}</h4>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary group-hover:animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">{review.text}</p>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

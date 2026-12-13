import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Sharma",
    role: "Business Owner, Nashik",
    text: "Dr. Anil Kulkarni and his team at WiFS made my LIC Jeevan Anand policy selection effortless. After 15 years, the maturity returns exceeded my expectations. Their expertise in life insurance planning is truly unmatched.",
    rating: 5,
    service: "LIC Life Insurance",
  },
  {
    name: "Dr. Meera Kulkarni",
    role: "Physician, Nashik",
    text: "When my father needed emergency cardiac surgery, Star Health's cashless claim was processed within hours — thanks to the WiFS team's guidance in choosing the right plan. The ₹12 lakh claim was settled without a single hassle. I cannot recommend WiFS enough.",
    rating: 5,
    service: "Star Health Insurance",
  },
  {
    name: "Vikram & Anjali Deshmukh",
    role: "Young Couple, Nashik",
    text: "Vaishali helped us build a comprehensive Care Health family floater plan that covers both of us and our newborn. The premium is affordable and the coverage is extensive. WiFS truly understands young families' needs.",
    rating: 5,
    service: "Care Health Insurance",
  },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % reviews.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((p) => (p + 1) % reviews.length);

  return (
    <section id="reviews" className="section-padding">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Testimonials</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground">Real stories from families we've helped protect and prosper.</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden rounded-[var(--card-radius)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="service-card p-8 md:p-12 relative"
              >
                <Quote className="absolute top-6 right-8 w-16 h-16 text-teal/10" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: reviews[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 font-body italic">
                  "{reviews[current].text}"
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="font-display text-lg font-bold text-foreground">{reviews[current].name}</p>
                    <p className="text-muted-foreground text-sm">{reviews[current].role}</p>
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-teal/10 text-teal text-xs font-semibold">
                    {reviews[current].service}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-secondary text-muted-foreground hover:bg-teal hover:text-teal-foreground transition-all"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-teal" : "w-2 bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full bg-secondary text-muted-foreground hover:bg-teal hover:text-teal-foreground transition-all"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

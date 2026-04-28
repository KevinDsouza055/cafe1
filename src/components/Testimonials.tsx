import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "A room that hums like a late afternoon. The gold leaf cappuccino is an event, not a drink.",
    name: "Amira Saleh",
    role: "Vogue Arabia",
  },
  {
    quote: "The slowest, most beautiful thirty minutes of my week. I keep returning.",
    name: "Thomas Laurent",
    role: "Le Fooding",
  },
  {
    quote: "Every detail calibrated — light, porcelain, crema. A quiet masterclass.",
    name: "Noa Bennett",
    role: "Monocle",
  },
];

export default function Testimonials() {
  return (
    <section id="experience" className="relative overflow-hidden py-32 md:py-48">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      </div>

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow justify-center">The experience</div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
            className="mt-6 font-serif text-5xl font-light leading-[1.05] md:text-7xl"
          >
            Whispered, <span className="italic text-gold">loudly</span>.
          </motion.h2>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="relative rounded-[1.5rem] bg-gradient-card p-8 shadow-soft transition-shadow duration-500 hover:shadow-elegant"
            >
              <div className="font-serif text-6xl leading-none text-primary/40">"</div>
              <blockquote className="mt-2 font-serif text-xl leading-snug text-cream md:text-2xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border/60 pt-5">
                <div className="font-serif text-lg text-gold">{t.name}</div>
                <div className="mt-1 text-[10px] tracking-[0.25em] uppercase text-foreground/50">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

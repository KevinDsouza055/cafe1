import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about-coffee.jpg";

const stats = [
  { n: "12", l: "Origin farms" },
  { n: "48h", l: "Slow roast" },
  { n: "7yr", l: "Craft since" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-48">
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-80" />
      <div className="container relative">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24 md:items-center">
          {/* Image */}
          <motion.div style={{ y: imgY }} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-elegant">
              <img
                src={aboutImg}
                alt="Artisan espresso cup"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
            </div>

            {/* Floating bean */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-12 hidden h-28 w-28 items-center justify-center rounded-full bg-gradient-card shadow-gold glass md:flex"
            >
              <span className="font-serif text-3xl text-gold">☕</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-6 bottom-10 hidden rounded-2xl border border-primary/30 bg-background/60 px-5 py-4 backdrop-blur-xl md:block"
            >
              <div className="font-serif text-4xl text-gold">A+</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-foreground/70">Roast grade</div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div style={{ y: textY }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="eyebrow mb-6"
            >
              Our philosophy
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-5xl font-light leading-[1.05] tracking-tight md:text-7xl"
            >
              Slowness, <span className="italic text-gold">distilled</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-foreground/70"
            >
              We travel to twelve farms each year, bring home beans the colour of
              dusk, and roast them unhurriedly. Every cup you hold is a slow
              afternoon in your palms — an invitation to pause.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-border/60 pt-10"
            >
              {stats.map((s) => (
                <div key={s.l} className="group">
                  <div className="font-serif text-4xl text-gold transition-transform duration-500 group-hover:-translate-y-1 md:text-5xl">
                    {s.n}
                  </div>
                  <div className="mt-2 text-[10px] tracking-[0.25em] uppercase text-foreground/60">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

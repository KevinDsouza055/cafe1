import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import videoAsset from "@/assets/hero-video.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.jpg";

export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (!headlineRef.current) return;
    const letters = headlineRef.current.querySelectorAll("[data-letter]");
    const ctx = gsap.context(() => {
      gsap.from(letters, {
        yPercent: 110,
        opacity: 0,
        rotate: 6,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.035,
        delay: 2.0,
      });
    });
    return () => ctx.revert();
  }, []);

  const splitLine = (text: string, offset = 0) =>
    text.split("").map((ch, i) => (
      <span key={`${text}-${i}`} className="inline-block overflow-hidden align-[0.02em]">
        <span data-letter className="inline-block" style={{ paddingRight: ch === " " ? "0.25em" : 0 }}>
          {ch === " " ? "\u00A0" : ch}
        </span>
        <span className="sr-only">{i === 0 && offset === 0 ? "" : ""}</span>
      </span>
    ));

  return (
    <section id="home" ref={wrapRef} className="relative h-[100svh] w-full overflow-hidden grain">
      {/* Parallax video */}
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <video
          src={videoAsset.url}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,hsl(24_30%_5%/0.7)_100%)]" />
      </motion.div>

      {/* Steam particles */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="absolute bottom-10 h-24 w-24 rounded-full bg-white/10 blur-3xl animate-steam"
            style={{
              left: `${15 + i * 12}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="eyebrow mb-8"
        >
          Est. 2019 · A craft of slowness
        </motion.div>

        <h1
          ref={headlineRef}
          className="font-serif text-[clamp(3rem,11vw,11rem)] font-light leading-[0.95] tracking-tight text-cream"
        >
          <span className="block">{splitLine("Where every")}</span>
          <span className="block italic text-gold">{splitLine("sip whispers", 1)}</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          className="mt-10 max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base"
        >
          A cinematic café, brewing rare beans from Addis to Antigua in rooms lit
          like late autumn afternoons.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#menu" className="btn-gold">
            <span>Explore Menu</span>
          </a>
          <a href="#about" className="btn-ghost-gold">
            Our Story
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/50">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-border">
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 bg-primary"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

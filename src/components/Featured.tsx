import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { MENU } from "@/store/cart";

gsap.registerPlugin(ScrollTrigger);

const featured = [...MENU, ...MENU].slice(0, 10);

export default function Featured() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const distance = track.scrollWidth - window.innerWidth + 120;
      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="featured" ref={sectionRef} className="relative overflow-hidden bg-espresso py-0">
      <div className="flex h-[100svh] items-center">
        <div className="relative w-full">
          <div className="container mb-14 flex items-end justify-between">
            <div>
              <div className="eyebrow">Featured this season</div>
              <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] md:text-7xl">
                House <span className="italic text-gold">favourites</span>
              </h2>
            </div>
            <div className="hidden text-xs tracking-[0.3em] uppercase text-foreground/50 md:block">
              Scroll →
            </div>
          </div>

          <div ref={trackRef} className="flex gap-6 pl-6 md:pl-16 will-change-transform">
            {featured.map((item, i) => (
              <article
                key={`${item.id}-${i}`}
                className="relative h-[60vh] w-[75vw] shrink-0 overflow-hidden rounded-[2rem] sm:w-[55vw] md:h-[70vh] md:w-[38vw] lg:w-[32vw]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="eyebrow">{item.category}</div>
                  <h3 className="mt-3 font-serif text-4xl leading-tight text-cream md:text-5xl">
                    {item.name}
                  </h3>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="font-serif text-2xl text-gold">${item.price.toFixed(2)}</div>
                    <div className="h-px w-24 bg-gradient-to-r from-primary to-transparent" />
                  </div>
                </div>
              </article>
            ))}
            <div className="w-32 shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

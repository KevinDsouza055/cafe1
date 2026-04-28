import { Instagram, Twitter } from "lucide-react";

const marquee = "MyCafe · Slow Brewed · Est. 2019 · Since Always · ";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-espresso">
      {/* Marquee */}
      <div className="overflow-hidden py-10">
        <div className="flex whitespace-nowrap animate-marquee font-serif text-[14vw] leading-none text-primary/10 md:text-[10vw]">
          <span>{marquee.repeat(2)}</span>
          <span>{marquee.repeat(2)}</span>
        </div>
      </div>

      <div className="container grid grid-cols-1 gap-10 pb-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-serif text-3xl text-gold">MyCafe</div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/60">
            A cinematic café. Rare beans, slow rooms, long afternoons. Open daily,
            early till late.
          </p>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">Visit</div>
          <p className="mt-4 text-sm text-foreground/80">
            14 Rue de l'Aurore<br />
            Paris, 75004
          </p>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">Follow</div>
          <div className="mt-4 flex gap-3">
            {[Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-border/60 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10"
              >
                <Icon className="h-4 w-4 text-foreground/70 transition-colors group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container flex flex-col items-start justify-between gap-3 border-t border-border/60 py-6 text-[11px] tracking-[0.2em] uppercase text-foreground/40 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} MyCafe — All rights reserved.</span>
        <span>Brewed with slowness.</span>
      </div>
    </footer>
  );
}

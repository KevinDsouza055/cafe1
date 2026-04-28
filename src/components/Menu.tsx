import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Category, MENU, useCart } from "@/store/cart";
import { toast } from "sonner";

const categories: Category[] = ["All", "Coffee", "Desserts", "Specials"];

export default function Menu() {
  const [cat, setCat] = useState<Category>("All");
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);

  const items = useMemo(
    () => (cat === "All" ? MENU : MENU.filter((m) => m.category === cat)),
    [cat],
  );

  return (
    <section id="menu" className="relative py-32 md:py-48">
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="eyebrow justify-center"
          >
            The menu
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 font-serif text-5xl font-light leading-[1.05] md:text-7xl"
          >
            Crafted, <span className="italic text-gold">cup by cup</span>
          </motion.h2>
        </div>

        {/* Filters */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-6 py-2.5 text-[11px] tracking-[0.25em] uppercase transition-all duration-500 ${
                cat === c
                  ? "text-primary-foreground"
                  : "text-foreground/70 hover:text-primary"
              }`}
            >
              {cat === c && (
                <motion.span
                  layoutId="cat-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-gradient-gold shadow-gold"
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.6, 0.05, 0.15, 0.95] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[1.5rem] bg-gradient-card p-4 shadow-soft transition-shadow duration-500 hover:shadow-elegant"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.6,0.05,0.15,0.95)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                  {item.tag && (
                    <span className="absolute left-4 top-4 rounded-full border border-primary/40 bg-background/60 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-primary backdrop-blur-md">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-5">
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl leading-tight text-cream">{item.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-foreground/60">{item.description}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-serif text-2xl text-gold">${item.price.toFixed(2)}</div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    add(item);
                    toast.success(`${item.name} added`, {
                      description: "Sliding into your cart",
                      action: { label: "View", onClick: () => setOpen(true) },
                    });
                  }}
                  aria-label={`Add ${item.name}`}
                  className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold text-primary-foreground opacity-0 shadow-gold transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-2"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

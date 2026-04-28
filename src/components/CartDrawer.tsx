import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cart";
import Checkout from "./Checkout";
import { useState } from "react";

export default function CartDrawer() {
  const { lines, open, setOpen, inc, dec, remove, subtotal, clear } = useCart();
  const [checkout, setCheckout] = useState(false);

  const total = subtotal();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-espresso/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.6, 0.05, 0.15, 0.95] }}
            className="fixed right-0 top-0 z-[80] flex h-[100svh] w-full flex-col bg-card shadow-elegant sm:w-[440px]"
            data-lenis-prevent
          >
            {/* Head */}
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-primary" />
                <span className="text-[11px] tracking-[0.3em] uppercase text-foreground/80">
                  {checkout ? "Checkout" : "Your Cart"}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 transition-colors hover:border-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {checkout ? (
              <Checkout
                onBack={() => setCheckout(false)}
                onDone={() => {
                  clear();
                  setCheckout(false);
                  setOpen(false);
                }}
              />
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  {lines.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <div className="font-serif text-3xl text-gold">Empty cup.</div>
                      <p className="mt-3 max-w-[260px] text-sm text-foreground/60">
                        Add a brew, a slow dessert, or one of our signatures.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-5">
                      <AnimatePresence initial={false}>
                        {lines.map((l) => (
                          <motion.li
                            key={l.item.id}
                            layout
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                            transition={{ duration: 0.35, ease: [0.6, 0.05, 0.15, 0.95] }}
                            className="flex gap-4"
                          >
                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                              <img src={l.item.image} alt={l.item.name} className="h-full w-full object-cover" />
                            </div>
                            <div className="flex flex-1 flex-col justify-between">
                              <div className="flex items-start justify-between gap-3">
                                <h4 className="font-serif text-lg leading-tight text-cream">
                                  {l.item.name}
                                </h4>
                                <button
                                  onClick={() => remove(l.item.id)}
                                  className="text-[10px] tracking-[0.2em] uppercase text-foreground/50 transition-colors hover:text-destructive"
                                >
                                  Remove
                                </button>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 rounded-full border border-border/60 px-1 py-1">
                                  <button
                                    onClick={() => dec(l.item.id)}
                                    aria-label="Decrease"
                                    className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-primary/10 hover:text-primary"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="w-6 text-center text-sm tabular-nums">{l.qty}</span>
                                  <button
                                    onClick={() => inc(l.item.id)}
                                    aria-label="Increase"
                                    className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-primary/10 hover:text-primary"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <div className="font-serif text-lg text-gold">
                                  ${(l.qty * l.item.price).toFixed(2)}
                                </div>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </div>

                {lines.length > 0 && (
                  <div className="border-t border-border/60 px-6 py-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] tracking-[0.3em] uppercase text-foreground/60">Subtotal</span>
                      <motion.span
                        key={total}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-3xl text-gold"
                      >
                        ${total.toFixed(2)}
                      </motion.span>
                    </div>
                    <p className="mt-1 text-xs text-foreground/50">Taxes & delivery calculated at checkout.</p>
                    <button onClick={() => setCheckout(true)} className="btn-gold mt-5 w-full">
                      <span>Proceed to Checkout</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

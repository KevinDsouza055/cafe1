import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";

export default function FloatingCart() {
  const count = useCart((s) => s.count());
  const setOpen = useCart((s) => s.setOpen);
  const open = useCart((s) => s.open);

  if (count === 0 || open) return null;

  return (
    <motion.button
      onClick={() => setOpen(true)}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.6 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold text-primary-foreground shadow-gold md:bottom-10 md:right-10"
      aria-label="Open cart"
    >
      <ShoppingBag className="h-5 w-5" />
      <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-espresso px-1.5 text-[11px] font-semibold text-gold ring-2 ring-primary">
        {count}
      </span>
      <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
    </motion.button>
  );
}

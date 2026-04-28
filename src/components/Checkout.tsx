import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export default function Checkout({
  onBack,
  onDone,
}: {
  onBack: () => void;
  onDone: () => void;
}) {
  const { lines, subtotal } = useCart();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const sub = subtotal();
  const delivery = sub > 0 ? 3.5 : 0;
  const tax = sub * 0.08;
  const total = sub + delivery + tax;

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      toast.success("Order placed", { description: "Your brew is on its way." });
      setTimeout(onDone, 1400);
    }, 1200);
  };

  if (placed) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-gold shadow-gold"
        >
          <Check className="h-8 w-8 text-primary-foreground" />
        </motion.div>
        <h3 className="mt-6 font-serif text-4xl text-gold">Merci.</h3>
        <p className="mt-3 max-w-[280px] text-sm text-foreground/60">
          Your order is brewing. A barista will prepare it with quiet care.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={place} className="flex flex-1 flex-col overflow-hidden">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 px-6 pt-4 text-[11px] tracking-[0.25em] uppercase text-foreground/60 transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3 w-3" /> Back to cart
      </button>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-4">
          <Field label="Full name" name="name" />
          <Field label="Phone" name="phone" type="tel" />
          <Field label="Delivery address" name="address" />
          <div className="grid grid-cols-2 gap-4">
            <Field label="City" name="city" />
            <Field label="Postal" name="postal" />
          </div>
          <Field label="Notes (optional)" name="notes" optional />
        </div>

        <div className="mt-8 rounded-2xl border border-border/60 bg-background/40 p-5">
          <div className="text-[11px] tracking-[0.3em] uppercase text-foreground/60">Order summary</div>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.item.id} className="flex items-center justify-between text-foreground/80">
                <span className="truncate">
                  {l.item.name} <span className="text-foreground/40">× {l.qty}</span>
                </span>
                <span className="tabular-nums">${(l.qty * l.item.price).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1.5 border-t border-border/60 pt-4 text-sm">
            <Row label="Subtotal" value={sub} />
            <Row label="Delivery" value={delivery} />
            <Row label="Tax" value={tax} />
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
            <span className="text-[11px] tracking-[0.3em] uppercase text-foreground/70">Total</span>
            <motion.span
              key={total.toFixed(2)}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-3xl text-gold"
            >
              ${total.toFixed(2)}
            </motion.span>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 px-6 py-5">
        <button type="submit" disabled={placing || lines.length === 0} className="btn-gold w-full disabled:opacity-60">
          <span>{placing ? "Placing order…" : "Place Order"}</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", optional }: { label: string; name: string; type?: string; optional?: boolean }) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-[0.25em] uppercase text-foreground/60">{label}</span>
      <input
        name={name}
        type={type}
        required={!optional}
        className="mt-2 w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/40"
        placeholder=""
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-foreground/70">
      <span>{label}</span>
      <span className="tabular-nums">${value.toFixed(2)}</span>
    </div>
  );
}

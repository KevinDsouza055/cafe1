import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.6, 0.05, 0.15, 0.95] } }}
        >
          <div className="absolute inset-0 bg-gradient-radial" />
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-5xl tracking-tight text-gold"
            >
              MyCafe
            </motion.div>
            <div className="relative h-px w-48 overflow-hidden bg-border">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-gold"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: [0.6, 0.05, 0.15, 0.95] }}
              />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground"
            >
              Brewing experience
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

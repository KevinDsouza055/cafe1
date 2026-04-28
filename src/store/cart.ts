import { create } from "zustand";
import latte from "@/assets/menu-latte.jpg";
import espresso from "@/assets/menu-espresso.jpg";
import macchiato from "@/assets/menu-macchiato.jpg";
import dessert1 from "@/assets/menu-dessert1.jpg";
import dessert2 from "@/assets/menu-dessert2.jpg";
import special1 from "@/assets/menu-special1.jpg";
import special2 from "@/assets/menu-special2.jpg";

export type Category = "All" | "Coffee" | "Desserts" | "Specials";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Exclude<Category, "All">;
  tag?: string;
}

export const MENU: MenuItem[] = [
  { id: "1", name: "Signature Latte", description: "Velvet milk, single-origin espresso, cocoa whisper.", price: 6.5, image: latte, category: "Coffee" },
  { id: "2", name: "Midnight Espresso", description: "Double shot, dense crema, 24-hour slow roast.", price: 4.2, image: macchiato, category: "Coffee", tag: "Barista's pick" },
  { id: "3", name: "Iced Caramel Reserve", description: "Cold brew pearls, salted caramel, cream cascade.", price: 7.0, image: latte, category: "Coffee" },
  { id: "4", name: "Molten Chocolate", description: "Dark 70% ganache core, vanilla bean cream.", price: 9.0, image: dessert1, category: "Desserts" },
  { id: "5", name: "Maison Tiramisu", description: "Mascarpone, aged amaretto, dusted cocoa.", price: 8.5, image: dessert2, category: "Desserts" },
  { id: "6", name: "Gold Leaf Cappuccino", description: "24k edible gold, rare Yemeni beans, silk foam.", price: 18.0, image: special1, category: "Specials", tag: "Signature" },
  { id: "7", name: "Rose Cardamom Latte", description: "Damask rose, green cardamom, honey blossom.", price: 8.0, image: special2, category: "Specials" },
  { id: "8", name: "Obsidian Mocha", description: "Charcoal infused dark chocolate, oat cream.", price: 7.5, image: espresso, category: "Specials" },
];

export interface CartLine {
  item: MenuItem;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  open: boolean;
  add: (item: MenuItem) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  setOpen: (v: boolean) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  lines: [],
  open: false,
  add: (item) =>
    set((s) => {
      const existing = s.lines.find((l) => l.item.id === item.id);
      if (existing) {
        return { lines: s.lines.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l)) };
      }
      return { lines: [...s.lines, { item, qty: 1 }] };
    }),
  inc: (id) => set((s) => ({ lines: s.lines.map((l) => (l.item.id === id ? { ...l, qty: l.qty + 1 } : l)) })),
  dec: (id) =>
    set((s) => ({
      lines: s.lines
        .map((l) => (l.item.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    })),
  remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.item.id !== id) })),
  setOpen: (v) => set({ open: v }),
  clear: () => set({ lines: [] }),
  count: () => get().lines.reduce((n, l) => n + l.qty, 0),
  subtotal: () => get().lines.reduce((n, l) => n + l.qty * l.item.price, 0),
}));

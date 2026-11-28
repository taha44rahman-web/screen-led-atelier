import { useState } from "react";
import { Minus, Plus, ShoppingCart, Archive } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { taka, type Product } from "@/lib/catalog";

export function ProductCard({ p, stepper = false }: { p: Product; stepper?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const low = p.stock <= 9;
  const onAdd = () => {
    add(p.id, stepper ? qty : 1);
    toast.success("Item Added", { description: `${p.name} • Cart total updated` });
    setQty(1);
  };
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-3 shadow-card">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
        {p.badge && <span className="absolute left-2 top-2 rounded-md bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">{p.badge}</span>}
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-background/85 px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
          <Archive className="size-3" /> {p.shelf}
        </span>
      </div>
      <div className="mt-3 flex justify-between gap-2 text-[11px] text-muted-foreground">
        <span className="truncate">{p.brand}</span>
        <span className={low ? "font-semibold text-destructive" : "text-primary"}>{p.stock <= 3 ? "Low stock" : low ? `${p.stock} left` : `${p.stock} in stock`}</span>
      </div>
      <h3 className="mt-1 font-serif text-lg font-semibold leading-snug">{p.name}</h3>
      <p className="text-xs text-muted-foreground">{p.nameBn} • {p.size}</p>
      <div className="mt-auto pt-3">
        <p className="font-serif text-2xl font-semibold text-primary">
          {taka(p.price)} {p.mrp && <span className="ml-1 font-sans text-xs font-normal text-muted-foreground line-through">{taka(p.mrp)}</span>}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          {stepper ? (
            <div className="inline-flex items-center rounded-full border border-border">
              <button aria-label={`Fewer ${p.name}`} className="p-2" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="size-3" /></button>
              <span className="w-5 text-center text-sm">{qty}</span>
              <button aria-label={`More ${p.name}`} className="p-2" onClick={() => setQty((q) => q + 1)}><Plus className="size-3" /></button>
            </div>
          ) : <span />}
          <button onClick={onAdd} aria-label={`Add ${p.name}`} className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            {stepper ? <ShoppingCart className="size-4" /> : <Plus className="size-4" />} Add
          </button>
        </div>
      </div>
    </article>
  );
}

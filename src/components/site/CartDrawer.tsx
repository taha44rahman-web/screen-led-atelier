import { Minus, Plus, ShoppingBag, MessageCircle, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { taka, whatsappLink } from "@/lib/catalog";

export const MIN_ORDER = 150;
export const DELIVERY_FEE = 20;

export function CartDrawer() {
  const { open, setOpen, lines, total, setQty, clear, count } = useCart();
  const message =
    "Hi KACHHE! My order:\n" +
    lines.map((l) => `• ${l.product.name} x${l.qty} = ${taka(l.qty * l.product.price)}`).join("\n") +
    `\nSubtotal: ${taka(total)} + ${taka(DELIVERY_FEE)} delivery\nDeliver to: `;
  const short = MIN_ORDER - total;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="font-serif text-2xl">Your Shopping Bag</SheetTitle>
          <SheetDescription>{count} items • Delivered to your hostel gate in 20-30 min</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center text-muted-foreground">
              <div>
                <ShoppingBag className="mx-auto size-10" />
                <p className="mt-3">Your bag is empty. Add a few essentials!</p>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                  <img src={l.product.image} alt={l.product.name} className="size-14 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{l.product.name}</p>
                    <p className="text-xs text-muted-foreground">{taka(l.product.price)} each</p>
                    <div className="mt-1 inline-flex items-center rounded-full border border-border">
                      <button aria-label="Fewer" className="p-1.5" onClick={() => setQty(l.id, l.qty - 1)}><Minus className="size-3" /></button>
                      <span className="w-6 text-center text-sm">{l.qty}</span>
                      <button aria-label="More" className="p-1.5" onClick={() => setQty(l.id, l.qty + 1)}><Plus className="size-3" /></button>
                    </div>
                  </div>
                  <p className="font-serif text-lg font-semibold">{taka(l.qty * l.product.price)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        {lines.length > 0 && (
          <div className="space-y-3 border-t border-border p-5">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>{taka(total)}</span></div>
            <div className="flex justify-between text-sm text-muted-foreground"><span>Flat hostel delivery</span><span>{taka(DELIVERY_FEE)}</span></div>
            <div className="flex justify-between font-serif text-xl font-semibold"><span>Total</span><span>{taka(total + DELIVERY_FEE)}</span></div>
            {short > 0 && <p className="rounded-lg bg-secondary p-2 text-xs">Add {taka(short)} more to reach the {taka(MIN_ORDER)} minimum for delivery.</p>}
            <a
              href={short > 0 ? undefined : whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              aria-disabled={short > 0}
              className={`flex items-center justify-center gap-2 rounded-full bg-primary py-3 font-semibold text-primary-foreground ${short > 0 ? "pointer-events-none opacity-50" : ""}`}
            >
              <MessageCircle className="size-4" /> Order on WhatsApp
            </a>
            <button onClick={clear} className="flex w-full items-center justify-center gap-1 text-xs text-muted-foreground hover:text-destructive">
              <Trash2 className="size-3" /> Empty bag
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

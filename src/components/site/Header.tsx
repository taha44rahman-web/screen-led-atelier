import { Link, useNavigate } from "@tanstack/react-router";
import { MapPin, Zap, MessageCircle, Store, Search, ShoppingBag, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { images, taka, whatsappLink } from "@/lib/catalog";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/how-it-works", label: "How It Works" },
] as const;

export function Header() {
  const { count, total, setOpen } = useCart();
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("kachhe-theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 overflow-x-auto whitespace-nowrap px-4 py-2 font-medium">
          <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" /> Store Open in Sylhet (8:00 AM - 12:00 Midnight)</span>
          <span className="opacity-50">|</span>
          <span className="inline-flex items-center gap-1"><Zap className="size-3.5" /> 20-30 Min Delivery to SUST, Modina Market & Akhalia Hostels</span>
          <span className="hidden opacity-50 md:inline">|</span>
          <span className="hidden items-center gap-1 md:inline-flex"><MessageCircle className="size-3.5" /> WhatsApp Quick Order: +880 1700-000000</span>
        </div>
      </div>
      <div className="border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link to="/" className="shrink-0"><Logo /></Link>
          <div className="hidden items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground lg:flex">
            <Store className="size-4 text-primary" /> Sylhet Station Rd / Varsity Gate
          </div>
          <form
            className="ml-auto hidden max-w-md flex-1 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 md:flex"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/shop", search: { q } });
            }}
          >
            <Search className="size-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search noodles, milk, chips..."
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
            />
          </form>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href={whatsappLink("Hi KACHHE! I'd like to order:")}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-primary/30 bg-soft px-4 py-2 text-sm font-semibold text-soft-foreground sm:inline-flex"
            >
              <MessageCircle className="size-4" /> WhatsApp Order
            </a>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              <ShoppingBag className="size-4" /> {taka(total)} <span className="text-xs opacity-75">({count} items)</span>
            </button>
            <button onClick={toggle} aria-label="Switch light or dark look" className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground">
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <img src={images.avatar} alt="Your profile" className="hidden size-9 rounded-full object-cover sm:block" />
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-1 font-medium text-muted-foreground hover:text-foreground"
              activeProps={{ className: "bg-primary text-primary-foreground hover:text-primary-foreground" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/how-it-works" hash="delivery" className="rounded-full px-3 py-1 font-medium text-muted-foreground hover:text-foreground">Delivery</Link>
          <Link to="/" hash="visit" className="rounded-full px-3 py-1 font-medium text-muted-foreground hover:text-foreground">Store Locator</Link>
          <Link to="/" hash="contact" className="rounded-full px-3 py-1 font-medium text-muted-foreground hover:text-foreground">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

import { MapPin, Clock, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";

const depts = ["Beverages & Cold Brews", "Instant Noodles & Meals", "Dairy, Bakery & Bread", "Midnight Munchies & Sweets", "Toiletries & Personal Hygiene", "Study Gear & Phone Cables", "First Aid & OTC Essentials"];
const zones = ["SUST Campuses & Halls", "Modina Market Mess Hubs", "Akhalia & Surma Hostels", "Self-Checkout Smart Kiosks", "WhatsApp Instant Dispatch", "Report Kiosk Machine Issue"];
const pays = ["bKash", "Nagad", "Rocket", "Cash on Delivery", "Visa / POS Card"];

export function Footer() {
  return (
    <footer id="contact" className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo large />
          <p className="mt-3 font-semibold text-primary">আপনার প্রয়োজন, একদম কাছে।</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Smart autonomous & assisted convenience kiosks serving student dorms, residential apartments, and campuses across Sylhet with ultra-fast express delivery and 24/7 pickup.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0" /> Station Road Hub & SUST Gate Point, Sylhet</li>
            <li className="flex gap-2"><Clock className="size-4 shrink-0" /> Open Daily: 8:00 AM – 12:00 Midnight</li>
            <li className="flex gap-2"><Phone className="size-4 shrink-0" /> Helpline: +880 1700-000000</li>
          </ul>
        </div>
        <FooterCol title="7 Departments" items={depts} />
        <FooterCol title="Hostel Zones & Help" items={zones} />
        <div>
          <h3 className="font-serif text-lg font-semibold">Secure Payments</h3>
          <p className="mt-3 text-sm text-muted-foreground">Instant contactless and digital payment on delivery or kiosk tap:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pays.map((p) => (
              <span key={p} className="rounded-md border border-border px-2.5 py-1 text-xs font-semibold">{p}</span>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-border p-3 text-xs">
            <p className="flex items-center gap-1 font-bold text-primary"><ShieldCheck className="size-4" /> 100% Guaranteed Fresh</p>
            <p className="mt-1 text-muted-foreground">All items packed safely from our certified Sylhet hub.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-4 py-5 text-xs text-muted-foreground">
          <span>© 2025 KACHHE Smart Micro-Retail Ltd. Sylhet, Bangladesh. All rights reserved.</span>
          <span className="flex gap-5"><span>Privacy Policy</span><span>Terms of Service</span><span>Refund & Replace</span></span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-serif text-lg font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";

const steps = [
  ["ENTER & EXPLORE", "Walk straight into our climate-controlled Sylhet mini-store and grab a basket at the gate."],
  ["PICK FREELY", "Touch and inspect fresh items. Transparent BDT prices on every shelf and pack."],
  ["SELF-SCAN KIOSK", "Pass the barcode over the laser beam. The Bangla/English screen updates your subtotal live."],
  ["INSTANT EASY PAY", "Scan bKash or Nagad QR, tap your card, or deposit notes into the smart acceptor."],
];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works | KACHHE" },
      { name: "description", content: "Self-checkout in store or 20-30 min WhatsApp hostel delivery in Sylhet." },
      { property: "og:title", content: "How It Works | KACHHE" },
      { property: "og:description", content: "Self-checkout in store or fast hostel delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: How,
});

function How() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-14 text-center">
        <h1 className="font-serif text-5xl font-semibold">How <span className="text-primary">KACHHE</span> Works</h1>
        <p className="mt-2 text-xl text-primary">কীভাবে কাছে কাজ করে</p>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-4">
        {steps.map(([t, d], i) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <p className="text-xs font-bold text-primary">STEP 0{i + 1}</p>
            <h2 className="mt-2 font-serif text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
      <section id="delivery" className="mx-auto mt-14 max-w-7xl px-4">
        <h2 className="font-serif text-3xl font-semibold">Online & WhatsApp Hostel Delivery</h2>
        <p className="mt-2 text-muted-foreground">Minimum order ৳ 150 • Flat ৳ 20 delivery • 20-30 min • Open until 12:00 AM</p>
      </section>
    </SiteLayout>
  );
}

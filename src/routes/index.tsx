import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { ProductCard } from "@/components/site/ProductCard";
import { images, products } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KACHHE | Sylhet Convenience Kiosk" },
      { name: "description", content: "Everyday hostel essentials near SUST with self-checkout and 20-30 min delivery." },
      { property: "og:title", content: "KACHHE | Sylhet Convenience Kiosk" },
      { property: "og:description", content: "আপনার প্রয়োজন, একদম কাছে।" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="hero-glow">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2">
          <div>
            <h1 className="font-serif text-5xl font-semibold leading-tight text-primary">আপনার প্রয়োজন,<br />একদম কাছে।</h1>
            <p className="mt-4 font-serif text-2xl">Everyday essentials, without the extra journey.</p>
            <p className="mt-3 max-w-lg text-muted-foreground">Walk into our self-checkout micro-store near SUST campus or tap online for swift 20-30 minute room delivery.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/shop" search={{ q: "" }} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">SHOP NOW</Link>
              <Link to="/how-it-works" className="rounded-full border border-border px-6 py-3 font-semibold">How It Works</Link>
            </div>
          </div>
          <img src={images.hero} alt="KACHHE kiosk shelves" fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-serif text-3xl font-semibold">Popular & Daily Essentials</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.filter((p) => p.group !== "shop").map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
      <section id="visit" className="mx-auto max-w-7xl px-4">
        <h2 className="font-serif text-3xl font-semibold">Visit Our Store in Sylhet</h2>
        <p className="mt-2 text-muted-foreground">Akhalia Varsity Road (Opposite SUST 2nd Gate), Sylhet 3114 • Open 8:00 AM – 12:00 Midnight</p>
      </section>
    </SiteLayout>
  );
}

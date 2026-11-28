import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({
    meta: [
      { title: "Shop | KACHHE Sylhet Kiosk" },
      { name: "description", content: "Browse snacks, groceries, personal care and study gear for 20-30 min hostel delivery in Sylhet." },
      { property: "og:title", content: "Shop | KACHHE Sylhet Kiosk" },
      { property: "og:description", content: "Everyday hostel essentials delivered in 20-30 minutes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { q } = Route.useSearch();
  const list = products.filter((p) => p.group === "shop" && p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-serif text-4xl font-semibold">Snacks & Instant Meals <span className="text-2xl text-muted-foreground">/ স্ন্যাকস ও খাবার</span></h1>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} stepper />)}
        </div>
        {list.length === 0 && <p className="mt-8 text-muted-foreground">No products match “{q}”.</p>}
      </section>
    </SiteLayout>
  );
}

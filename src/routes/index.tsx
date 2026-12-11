import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, ChevronDown, Search, Sparkles, Truck } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { ProductCard } from "../components/product-card";
import { categories, products } from "../lib/catalog";
import { Button } from "../components/ui/button";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.string().optional(),
});

const heroImage =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85";

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "ShopEase AI — Thoughtful finds for everyday living" },
      { name: "description", content: "Discover considered essentials for home, daily rituals, and life on the go." },
      { property: "og:title", content: "ShopEase AI — Thoughtful finds for everyday living" },
      { property: "og:description", content: "Discover considered essentials for home, daily rituals, and life on the go." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [searchText, setSearchText] = useState(search.q ?? "");
  const selectedCategory = search.category ?? "All finds";
  const sortBy = ["price-low", "price-high"].includes(search.sort ?? "") ? search.sort : "featured";
  const normalizedQuery = (search.q ?? "").trim().toLowerCase();

  const visibleProducts = products
    .filter((product) => selectedCategory === "All finds" || product.category === selectedCategory)
    .filter((product) => {
      if (!normalizedQuery) return true;
      return `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedQuery);
    })
    .sort((left, right) => {
      if (sortBy === "price-low") return left.price - right.price;
      if (sortBy === "price-high") return right.price - left.price;
      return left.rank - right.rank;
    });

  const setCategory = (category: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, category: category === "All finds" ? undefined : category }),
      replace: true,
    });
  };

  const setSort = (sort: string) => {
    void navigate({ to: ".", search: (previous) => ({ ...previous, sort: sort === "featured" ? undefined : sort }), replace: true });
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void navigate({ to: ".", search: (previous) => ({ ...previous, q: searchText.trim() || undefined }), replace: true });
  };

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-surface-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 lg:px-12 lg:py-20">
          <div className="relative z-10 max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Sparkles aria-hidden="true" className="size-3.5" /> The thoughtful everyday edit
            </p>
            <h1 className="max-w-[13ch] font-display text-5xl leading-[1.03] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl">
              Good things, <span className="text-primary">well chosen.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Useful, lasting finds for the spaces you love and the little rituals that make a day feel like yours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href="#products">Shop the edit <ArrowRight aria-hidden="true" className="ml-2 size-4" /></a>
              </Button>
              <a href="#categories" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background">
                Browse categories <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-primary" /> Thoughtfully selected</span>
              <span className="inline-flex items-center gap-2"><Truck aria-hidden="true" className="size-4 text-primary" /> Free shipping over $75</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[660px] lg:ml-auto">
            <div className="absolute -left-5 top-8 z-10 hidden max-w-48 rounded-2xl border border-border/70 bg-background/95 p-4 shadow-xl sm:block lg:-left-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Made for daily use</p>
              <p className="mt-1.5 font-display text-xl text-foreground">Keep the good things close.</p>
            </div>
            <div className="relative aspect-[1.16/1] overflow-hidden rounded-[2rem] bg-surface-sage shadow-2xl shadow-primary/10 sm:aspect-[1.25/1]">
              <img
                src={heroImage}
                alt="Warm, sunlit living room with considered modern furniture and natural textures"
                fetchPriority="high"
                width={1400}
                height={1120}
                className="size-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-foreground/70 via-foreground/20 to-transparent p-5 pt-20 text-primary-foreground sm:p-7 sm:pt-28">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/80">The spring edit</p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl">Room to feel at home</p>
                </div>
                <Link to="/products/$productId" params={{ productId: "linen-throw" }} aria-label="Explore the linen throw" className="grid size-11 shrink-0 place-items-center rounded-full bg-background text-foreground transition-transform hover:scale-105">
                  <ArrowRight aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </div>
            <div className="absolute -bottom-5 right-5 rounded-2xl border border-border/70 bg-background px-4 py-3 shadow-xl sm:bottom-7 sm:-right-5 sm:px-5 sm:py-4">
              <p className="text-xs font-medium text-muted-foreground">A little more considered</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">Better basics, better days.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Shop by category" id="categories" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Explore the collection</p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground sm:text-4xl">A good place to start</h2>
          </div>
          <a href="#products" className="hidden items-center gap-2 pb-1 text-sm font-semibold text-primary sm:inline-flex">View all finds <ArrowRight aria-hidden="true" className="size-4" /></a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => {
                setCategory(category.name);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group text-left"
            >
              <span className="relative block aspect-[1.08/0.8] overflow-hidden rounded-2xl bg-surface-sage sm:rounded-3xl">
                <img src={category.image} alt={category.alt} width={600} height={440} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-linear-to-t from-foreground/60 via-transparent to-transparent" />
                <span className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-sm font-semibold text-primary-foreground sm:bottom-4 sm:text-base">
                  {category.name}<ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="products" className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Good things, right this way</p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground sm:text-4xl">Find your next favorite</h2>
              <p className="mt-2 text-sm text-muted-foreground">Small upgrades. Long-lasting joy.</p>
            </div>
            <form onSubmit={submitSearch} role="search" className="flex w-full max-w-lg gap-2">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search products</span>
                <Search aria-hidden="true" className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.currentTarget.value)}
                  placeholder="Try ‘lamp’ or ‘weekend bag’"
                  className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-4 text-sm text-foreground outline-hidden transition-shadow placeholder:text-muted-foreground focus:ring-3 focus:ring-ring/25"
                />
              </label>
              <Button type="submit" className="h-12 rounded-full px-5">Search</Button>
            </form>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Product categories">
              {["All finds", ...categories.map((category) => category.name)].map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${selectedCategory === category ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"}`}
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
              <span>Sort by</span>
              <span className="relative inline-flex items-center">
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(event) => setSort(event.currentTarget.value)}
                  className="h-10 appearance-none rounded-full border border-input bg-background py-2 pl-4 pr-9 font-medium text-foreground outline-hidden focus:ring-3 focus:ring-ring/25"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 size-4 text-muted-foreground" />
              </span>
            </label>
          </div>

          {normalizedQuery && <p className="mt-5 text-sm text-muted-foreground">Showing results for <span className="font-semibold text-foreground">“{search.q}”</span></p>}
          {visibleProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-border bg-background px-6 py-16 text-center">
              <p className="font-display text-2xl text-foreground">No finds just yet</p>
              <p className="mt-2 text-sm text-muted-foreground">Try another search or choose a different category.</p>
              <Button type="button" variant="outline" className="mt-5 rounded-full" onClick={() => { setSearchText(""); setCategory("All finds"); void navigate({ to: ".", search: {}, replace: true }); }}>Clear filters</Button>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid overflow-hidden rounded-[2rem] bg-primary-deep text-primary-foreground lg:grid-cols-[1fr_0.78fr]">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">A little welcome from us</p>
            <h2 className="mt-3 max-w-md font-display text-3xl leading-tight sm:text-4xl">The good stuff is better together.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/75">Make your first order $75 or more and shipping is on us. Thoughtful finds, delivered with care.</p>
            <Button asChild variant="secondary" size="lg" className="mt-7 w-fit rounded-full px-6">
              <a href="#products">Find something good <ArrowRight aria-hidden="true" className="ml-2 size-4" /></a>
            </Button>
          </div>
          <div className="relative min-h-56 sm:min-h-72 lg:min-h-full">
            <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=80" alt="A calm, naturally styled living space" width={1100} height={800} loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-primary-deep/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Truck aria-hidden="true" className="size-5" /></span><span><strong className="block text-sm text-foreground">Shipping on us</strong><span className="text-xs text-muted-foreground">On orders over $75</span></span></div>
          <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Check aria-hidden="true" className="size-5" /></span><span><strong className="block text-sm text-foreground">Picked with purpose</strong><span className="text-xs text-muted-foreground">Useful things, no noise</span></span></div>
          <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Sparkles aria-hidden="true" className="size-5" /></span><span><strong className="block text-sm text-foreground">Help when you need it</strong><span className="text-xs text-muted-foreground">A friendly hand, always</span></span></div>
        </div>
      </section>
    </main>
  );
}
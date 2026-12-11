import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";

import { useStore } from "./store-context";

export function SiteHeader() {
  const { cartCount } = useStore();

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium tracking-wide text-primary-foreground sm:text-sm">
        A little welcome from us — shipping is on us over $75 <ArrowRight aria-hidden="true" className="ml-1 inline size-3.5" />
      </div>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <Link to="/" aria-label="ShopEase AI home" className="shrink-0 text-xl font-bold tracking-[-0.06em] text-primary-deep sm:text-2xl">
            ShopEase <span className="font-display font-normal tracking-normal">AI</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            <a href="/#products" className="text-sm font-medium text-foreground transition-colors hover:text-primary">Shop all</a>
            <a href="/#categories" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Categories</a>
            <a href="/#products" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">The thoughtful edit</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden text-xs text-muted-foreground sm:block">Good things, well chosen.</span>
            <Link to="/cart" aria-label={`Shopping bag, ${cartCount} items`} className="relative grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary">
              <ShoppingBag aria-hidden="true" className="size-[18px]" />
              <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
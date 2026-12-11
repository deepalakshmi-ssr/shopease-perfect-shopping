import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { toast } from "sonner";

import { formatPrice, type Product } from "../lib/catalog";
import { Button } from "./ui/button";
import { useStore } from "./store-context";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();

  const handleAdd = () => {
    addToCart(product.id);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden rounded-2xl bg-surface-sage sm:rounded-3xl">
        <Link to="/products/$productId" params={{ productId: product.id }} aria-label={`View ${product.name}`} className="block aspect-[0.83/1] overflow-hidden">
          <img src={product.image} alt={product.alt} width={900} height={1080} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        </Link>
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-primary sm:left-4 sm:top-4 sm:text-[11px]">{product.badge}</span>}
        <Link to="/products/$productId" params={{ productId: product.id }} aria-label={`View ${product.name}`} className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-background/95 text-foreground opacity-100 shadow-sm transition-all hover:bg-primary hover:text-primary-foreground sm:bottom-4 sm:right-4 sm:size-10">
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <div className="px-0.5 pt-3 sm:pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">{product.category}</p>
        <div className="mt-1 flex items-start justify-between gap-2">
          <Link to="/products/$productId" params={{ productId: product.id }} className="min-w-0 text-sm font-semibold leading-5 text-foreground transition-colors hover:text-primary sm:text-base">{product.name}</Link>
          <div className="shrink-0 text-right text-sm font-semibold text-foreground">{formatPrice(product.price)}{product.compareAt && <span className="ml-1.5 text-xs font-normal text-muted-foreground line-through">{formatPrice(product.compareAt)}</span>}</div>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star aria-hidden="true" className="size-3.5 fill-accent-warm text-accent-warm" />
          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>
        <Button type="button" variant="outline" onClick={handleAdd} className="mt-3 h-9 w-full rounded-full border-primary/25 bg-background text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground sm:mt-4 sm:h-10 sm:text-sm">
          Add to bag · {formatPrice(product.price)}
        </Button>
      </div>
    </article>
  );
}
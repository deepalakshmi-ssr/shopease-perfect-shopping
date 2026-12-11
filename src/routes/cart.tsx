import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { useStore } from "../components/store-context";
import { Button } from "../components/ui/button";
import { formatPrice } from "../lib/catalog";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your bag | ShopEase AI" },
      { name: "description", content: "Review your ShopEase AI bag and update quantities before checkout." },
      { property: "og:title", content: "Your bag | ShopEase AI" },
      { property: "og:description", content: "Review your ShopEase AI bag and update quantities before checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { cartItems, subtotal, setQuantity, removeFromCart } = useStore();
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 7;

  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Your edit</p>
          <h1 className="mt-2 font-display text-4xl tracking-tight text-foreground sm:text-5xl">Your bag</h1>
        </div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-deep"><ArrowLeft aria-hidden="true" className="size-4" /> Keep browsing</Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center sm:py-24">
          <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary"><ShoppingBag aria-hidden="true" className="size-7" /></span>
          <h2 className="mt-5 font-display text-3xl text-foreground">Your bag is taking a breather</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">When something feels just right, you can add it here.</p>
          <Button asChild className="mt-6 rounded-full px-6"><Link to="/">Find something good</Link></Button>
        </div>
      ) : (
        <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div className="divide-y divide-border">
            {cartItems.map(({ product, quantity }) => (
              <article key={product.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:gap-6">
                <Link to="/products/$productId" params={{ productId: product.id }} className="aspect-[0.83/1] overflow-hidden rounded-xl bg-surface-sage sm:rounded-2xl">
                  <img src={product.image} alt={product.alt} width={900} height={1080} loading="lazy" className="size-full object-cover" />
                </Link>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{product.category}</p>
                  <Link to="/products/$productId" params={{ productId: product.id }} className="mt-1 block truncate text-base font-semibold text-foreground hover:text-primary sm:text-lg">{product.name}</Link>
                  <p className="mt-1 text-sm font-semibold text-foreground">{formatPrice(product.price)}</p>
                  <div className="mt-4 inline-flex h-9 items-center rounded-full border border-input bg-background">
                    <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity - 1)} className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"><Minus aria-hidden="true" className="size-3.5" /></button>
                    <span aria-label={`${quantity} in bag`} className="w-7 text-center text-sm font-medium text-foreground">{quantity}</span>
                    <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity + 1)} className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"><Plus aria-hidden="true" className="size-3.5" /></button>
                  </div>
                  <button type="button" onClick={() => removeFromCart(product.id)} className="ml-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"><Trash2 aria-hidden="true" className="size-3.5" /> Remove</button>
                </div>
                <p className="col-start-2 text-right text-sm font-semibold text-foreground sm:col-start-3 sm:row-start-1">{formatPrice(product.price * quantity)}</p>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-surface-soft p-5 sm:p-6">
            <h2 className="font-display text-2xl text-foreground">A little summary</h2>
            <div className="mt-5 space-y-3 border-b border-border pb-5 text-sm">
              <div className="flex justify-between gap-3 text-muted-foreground"><span>Subtotal</span><span className="font-medium text-foreground">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between gap-3 text-muted-foreground"><span>Shipping</span><span className="font-medium text-foreground">{shipping === 0 ? "On us" : formatPrice(shipping)}</span></div>
            </div>
            <div className="mt-4 flex justify-between text-base font-semibold text-foreground"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{subtotal >= 75 ? "You unlocked free shipping. Nice." : `You're ${formatPrice(75 - subtotal)} away from free shipping.`}</p>
            <Button type="button" disabled className="mt-5 h-12 w-full rounded-full">Checkout is being set up</Button>
            <p className="mt-3 text-center text-[11px] leading-5 text-muted-foreground">No payment will be collected. This is a demonstration store.</p>
          </aside>
        </div>
      )}
    </main>
  );
}
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import { toast } from "sonner";

import { useStore } from "../components/store-context";
import { Button } from "../components/ui/button";
import { formatPrice, getProduct } from "../lib/catalog";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const product = loaderData;
    const title = product ? `${product.name} | ShopEase AI` : "Thoughtful finds | ShopEase AI";
    const description = product?.description ?? "Discover considered essentials at ShopEase AI.";
    const image = product?.image;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  errorComponent: () => <div className="mx-auto max-w-3xl px-5 py-20 text-center"><h1 className="font-display text-3xl text-foreground">This find could not load</h1><p className="mt-2 text-muted-foreground">Please go back and try another one.</p><Button asChild className="mt-6 rounded-full"><Link to="/">Back to the shop</Link></Button></div>,
  notFoundComponent: () => <div className="mx-auto max-w-3xl px-5 py-20 text-center"><h1 className="font-display text-3xl text-foreground">We couldn’t find that item</h1><p className="mt-2 text-muted-foreground">It may have moved on to a new home.</p><Button asChild className="mt-6 rounded-full"><Link to="/">Back to the shop</Link></Button></div>,
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const { addToCart } = useStore();

  const handleAdd = () => {
    addToCart(product.id);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"><ArrowLeft aria-hidden="true" className="size-4" /> Back to the shop</Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-[2rem] bg-surface-sage">
          <img src={product.image} alt={product.alt} width={1000} height={1200} fetchPriority="high" className="aspect-[0.92/1] size-full object-cover" />
        </div>
        <div className="flex flex-col justify-center py-2 lg:py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{product.category}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><span className="inline-flex items-center gap-1.5 text-foreground"><Star aria-hidden="true" className="size-4 fill-accent-warm text-accent-warm" /> {product.rating.toFixed(1)}</span><span>·</span><span>{product.reviewCount} thoughtful reviews</span></div>
          <p className="mt-6 text-2xl font-semibold text-foreground">{formatPrice(product.price)}{product.compareAt && <span className="ml-3 text-base font-normal text-muted-foreground line-through">{formatPrice(product.compareAt)}</span>}</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{product.description}</p>
          <div className="mt-6 space-y-3">
            {product.details.map((detail) => <p key={detail} className="flex items-start gap-2.5 text-sm text-foreground"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />{detail}</p>)}
          </div>
          <Button type="button" onClick={handleAdd} size="lg" className="mt-8 h-13 w-full rounded-full text-base sm:max-w-md">Add to bag — {formatPrice(product.price)}</Button>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-border py-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Truck aria-hidden="true" className="size-4 text-primary" /> Free shipping over $75</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="size-4 text-primary" /> Secure demonstration checkout</span>
          </div>
          <div className="mt-5 rounded-2xl bg-surface-soft p-4 text-sm leading-6 text-muted-foreground">This sample shop does not collect payment details. Orders are for demonstration only.</div>
        </div>
      </div>
      <div className="mt-16 border-t border-border pt-10 sm:mt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">More good things</p>
        <h2 className="mt-2 font-display text-3xl text-foreground">A few more to browse</h2>
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4">
          {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => <ProductCardMini key={item.id} product={item} />)}
        </div>
      </div>
    </main>
  );
}

function ProductCardMini({ product }: { product: ReturnType<typeof getProduct> & {} }) {
  if (!product) return null;
  return (
    <Link to="/products/$productId" params={{ productId: product.id }} className="group min-w-0">
      <div className="aspect-[0.83/1] overflow-hidden rounded-2xl bg-surface-sage sm:rounded-3xl"><img src={product.image} alt={product.alt} width={900} height={1080} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{product.category}</p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground group-hover:text-primary">{product.name}</p>
      <p className="mt-1 text-sm text-muted-foreground">{formatPrice(product.price)}</p>
    </Link>
  );
}
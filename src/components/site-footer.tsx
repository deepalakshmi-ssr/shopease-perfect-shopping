import { ArrowRight, Instagram, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
          <div>
            <a href="/" className="text-2xl font-bold tracking-[-0.06em]">ShopEase <span className="font-display font-normal tracking-normal">AI</span></a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-primary-foreground/70">Useful things, little joys, and a more thoughtful way to shop the everyday.</p>
          </div>
          <div className="sm:justify-self-end">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/65">Stay in the know</p>
            <a href="mailto:hello@shopease.example" className="mt-3 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent-warm">
              <Mail aria-hidden="true" className="size-4" /> hello@shopease.example <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-primary-foreground/15 pt-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ShopEase AI. A thoughtful little shop.</p>
          <div className="flex items-center gap-5">
            <a href="/#products" className="transition-colors hover:text-primary-foreground">Shop</a>
            <a href="mailto:hello@shopease.example" className="transition-colors hover:text-primary-foreground">Contact</a>
            <a href="https://instagram.com" aria-label="Instagram" className="transition-colors hover:text-primary-foreground"><Instagram aria-hidden="true" className="size-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
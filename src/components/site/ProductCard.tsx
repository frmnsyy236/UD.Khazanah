import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Product = {
  name: string;
  price: string;
  rating: number;
  reviews: number;
  initials: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative flex h-44 items-center justify-center bg-brand-tint">
        {/* <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">
          Best Seller
        </span> */}
        <span className="font-display text-3xl font-extrabold tracking-tight text-primary/40">
          {product.initials}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-base font-semibold leading-snug">{product.name}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-current text-primary" />
          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews} ulasan)</span>
        </div>
        <p className="mt-1 font-display text-lg font-bold text-primary">{product.price}</p>
        <Button variant="soft" size="sm" className="mt-3 w-full">
          <ShoppingCart />
          Beli Sekarang
        </Button>
      </div>
    </article>
  );
}

import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export type Product = {
  name: string;
  category: string;
  price: string;
  rating: number;
  reviews: number;
  initials: string;
  image: string;
};

export function ProductCard({ product }: { product: Product }) {
  const handleWhatsApp = () => {
    // GANTI dengan nomor WhatsApp bisnis kamu
    const phoneNumber = "6282296623349";

    const message = `Halo, saya ingin memesan:

Produk: ${product.name}
Harga: ${product.price}

Mohon informasi ketersediaan produk dan total biaya pengiriman.

Terima kasih.`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* FOTO PRODUK */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-4xl font-bold text-primary">{product.initials}</span>
          </div>
        )}

        {/* BADGE BEST SELLER */}
        <div className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          Best Seller
        </div>
      </div>

      {/* INFORMASI PRODUK */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-base font-semibold leading-snug">{product.name}</h3>

        {/* RATING */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-current text-primary" />

          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>

          <span>({product.reviews} ulasan)</span>
        </div>

        {/* HARGA */}
        <p className="mt-1 font-display text-lg font-bold text-primary">{product.price}</p>

        {/* BUTTON WHATSAPP */}
        <Button variant="soft" size="sm" className="mt-3 w-full" onClick={handleWhatsApp}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Beli Sekarang
        </Button>
      </div>
    </article>
  );
}

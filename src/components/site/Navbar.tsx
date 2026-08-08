import { useState } from "react";
import { Menu, Search, ShoppingCart, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoKhazanah from "@/assets/Ud.khanzah.jpg";

const links = [
  { label: "Home", href: "#home" },
  { label: "Produk", href: "#produk" },
  // { label: "Paket Grosir", href: "#grosir" },
  // { label: "Distributor", href: "#grosir" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href="#home" className="flex items-center gap-2">
          <img src={logoKhazanah} alt="Logo UD.KHAZANAH" className="h-10 w-10 object-contain" />

          <span className="font-display font-extrabold">UD.KHAZANAH</span>
        </a>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm text-black lg:flex">
  {links.map((l) => (
    <li key={l.label}>
      <a
        href={l.href}
        className="whitespace-nowrap font-medium text-black transition-colors hover:text-primary"
      >
        {l.label}
      </a>
    </li>
  ))}
</ul>

        <div className="ml-auto flex items-center gap-1.5">
          {/* <Button variant="ghost" size="icon" aria-label="Cari produk" className="rounded-full">
            <Search />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Keranjang" className="relative rounded-full">
            <ShoppingCart />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
          </Button>
          <Button variant="hero" className="hidden sm:inline-flex">
            Belanja Sekarang
          </Button> */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-border bg-background px-5 py-4 text-sm lg:hidden">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-2 text-muted-foreground hover:bg-secondary hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <Button variant="hero" className="w-full">
              Belanja Sekarang
            </Button>
          </li>
        </ul>
      )}
    </header>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  Droplets,
  HeartHandshake,
  Instagram,
  Leaf,
  MessageCircle,
  Music2,
  Package,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/Navbar";
import { ProductCard, type Product } from "@/components/site/ProductCard";
import heroImage from "@/assets/hero-herbal.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HerbaNusa — Distributor & Supplier Produk Herbal Indonesia" },
      {
        name: "description",
        content:
          "Distributor herbal berkualitas: madu, habbatussauda, sari kurma, minyak zaitun. Harga grosir untuk pembelian eceran hingga partai besar se-Indonesia.",
      },
      {
        property: "og:title",
        content: "HerbaNusa — Distributor & Supplier Produk Herbal Indonesia",
      },
      {
        property: "og:description",
        content:
          "Distributor herbal berkualitas: madu, habbatussauda, sari kurma, minyak zaitun. Harga grosir untuk pembelian eceran hingga partai besar se-Indonesia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const trust = [
  "Produk Berkualitas",
  // "Harga Grosir",
  // "Stok Selalu Tersedia",
  // "Pengiriman Seluruh Indonesia",
];

const categories = [
  { name: "Minyak Zaitun", icon: Droplets },
  { name: "Herbal Kapsul", icon: Pill },
  { name: "Madu", icon: Droplets },
  { name: "Habbatussauda", icon: Sparkles },
  { name: "Sari Kurma", icon: Leaf },

  // { name: "Paket Grosir", icon: Boxes },
];

const products: Product[] = [
  {
    name: "KAPSUL IKAN GABUS",
    category: "Herbal Kapsul",
    price: "Rp 85.000",
    rating: 4.9,
    reviews: 312,
    initials: "MH",
    image: "/product/ikan-gabus.jpg",
  },
  {
    name: "KAPSUL HABBASYIFA",
    category: "Herbal Kapsul",
    price: "Rp 65.000",
    rating: 4.8,
    reviews: 214,
    initials: "HB",
    image: "/product/habbasyifa-kapsul.jpg",
  },
  {
    name: "OLIVE OIL",
    category: "Minyak Zaitun",
    price: "Rp 45.000",
    rating: 4.7,
    reviews: 178,
    initials: "SK",
    image: "/product/Olive oil 350.jpg",
  },
  {
    name: "HABBASYI OIL ZAITUN",
    category: "Minyak Zaitun",
    price: "Rp 95.000",
    rating: 4.9,
    reviews: 143,
    initials: "MZ",
    image: "/product/Habbasyi-oil.jpg",
  },
  {
    name: "Herbal Kapsul",
    category: "Herbal Kapsul",
    price: "Rp 55.000",
    rating: 4.6,
    reviews: 96,
    initials: "HK",
    image: "/product/sigurah-kapsul.jpg",
  },
];

const whyUs = [
  {
    title: "Kualitas Terpercaya",
    icon: ShieldCheck,
    text: "Produk terkurasi dari mitra produsen terpercaya.",
  },
  // { title: "Harga Kompetitif", icon: Tags, text: "Skema harga bertingkat untuk eceran hingga distributor." },
  {
    title: "Packing Aman",
    icon: Package,
    text: "Pengemasan berlapis agar produk tiba dalam kondisi baik.",
  },
  {
    title: "Pengiriman Cepat",
    icon: Truck,
    text: "Pesanan diproses di hari yang sama pada jam kerja.",
  },
];

const testimonials = [
  {
    name: "Rina Puspita",
    role: "Pemilik Toko · Bandung",
    text: "Stok selalu tersedia dan pengiriman rapi. Harga grosirnya masuk akal untuk toko kecil.",
  },
  {
    name: "Ahmad Fauzi",
    role: "Distributor · Surabaya",
    text: "Komunikasi tim cepat dan pengemasan aman. Sudah rutin ambil paket grosir tiap bulan.",
  },
  {
    name: "Siti Nurhaliza",
    role: "Pemilik Toko · Medan",
    text: "Kualitas produk konsisten, pelanggan toko saya banyak yang repeat order.",
  },
];

function Index() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredProducts =
    selectedCategory === "Semua"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      <main>
        {/* HERO */}
        <section id="home" className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-brand-tint"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 bottom-0 h-40 w-40 rotate-12 rounded-[3rem] border border-brand-soft"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                <Leaf className="h-3.5 w-3.5" />
                Herbal Indonesia
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl lg:text-[3.4rem]">
                Herbal Berkualitas untuk Kebutuhan Anda
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                Produk herbal pilihan dengan harga kompetitif untuk pembelian eceran hingga partai
                besar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="hero" size="xl" asChild>
                  <a href="#produk">
                    Lihat Produk <ArrowRight />
                  </a>
                </Button>
                {/* <Button variant="outlineBrand" size="xl" asChild>
                  <a href="#grosir">Lihat Paket Grosir</a>
                </Button> */}
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
                <img
                  src={heroImage}
                  alt="Rangkaian produk herbal premium: madu, habbatussauda, minyak zaitun, dan sari kurma"
                  width={1200}
                  height={1008}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
        {/* TRUST BAR */}
        <section className="border-y border-border bg-brand-tint">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                {t}
              </div>
            ))}
          </div>
        </section>

        <section id="grosir" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionHeading
            eyebrow="Kategori"
            title="Pilih kategori produk herbal"
            subtitle="Katalog lengkap untuk kebutuhan konsumsi pribadi maupun stok penjualan."
          />

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => {
                  setSelectedCategory(name);

                  document.getElementById("produk")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-3 py-6 text-center transition-colors hover:border-primary/40 hover:bg-secondary"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-primary transition-colors group-hover:bg-background">
                  <Icon className="h-5 w-5" />
                </span>

                <span className="text-sm font-medium">{name}</span>
              </button>
            ))}
          </div>
        </section>
        {/* PRODUK TERLARIS */}
        <section id="produk" className="border-y border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <SectionHeading
              eyebrow="Produk Terlaris"
              title="Paling banyak dipesan pelanggan"
              subtitle="Harga tertera adalah harga satuan. Harga grosir tersedia untuk pembelian dalam jumlah besar."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
            </div>
          </div>
        </section>
        {/* GROSIR
        <section className="bg-brand-deep text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-20 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Pembelian Grosir Jadi Lebih Mudah
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/75">
                Dapatkan harga khusus untuk pembelian dalam jumlah besar dengan proses pemesanan
                yang sederhana.
              </p>
              <Button variant="onDark" size="xl" className="mt-8" asChild>
                <a href="#kontak">Minta Penawaran</a>
              </Button>
            </div>
            <div className="grid gap-3">
              {[
                { title: "Harga bertingkat", text: "Semakin besar volume, semakin hemat harganya.", icon: Tags },
                { title: "Produk siap jual", text: "Kemasan retail lengkap dengan label dan legalitas.", icon: BadgeCheck },
                { title: "Pendampingan tim", text: "Konsultasi kebutuhan stok bersama tim kami.", icon: HeartHandshake },
              ].map(({ title, text, icon: Icon }) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <h3 className="font-display font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-primary-foreground/70">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
        {/* WHY US */}
        <section id="tentang" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionHeading
            eyebrow="Kenapa HerbaNusa"
            title=" Herbal yang profesional"
            subtitle="Kami fokus pada konsistensi kualitas, kecepatan layanan."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>
        {/* TESTIMONIAL
        <section className="border-y border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <SectionHeading eyebrow="Testimoni" title="Dipercaya mitra di berbagai kota" />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex gap-0.5 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint font-display text-sm font-bold text-primary">
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{t.name}</span>
                      <span className="block text-xs text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section> */}
        {/* CTA */}
        <section id="kontak" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="rounded-3xl bg-accent px-6 py-12 text-center md:px-12">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-accent-foreground md:text-4xl">
              Butuh Bantuan Memilih Produk?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-accent-foreground/80">
              Hubungi tim kami untuk mendapatkan rekomendasi produk.
            </p>

            <Button
              variant="hero"
              size="xl"
              className="mt-8"
              onClick={() =>
                window.open(
                  "https://wa.me/6282296623349?text=Halo%20kak%2C%20saya%20ingin%20mendapatkan%20rekomendasi%20produk.",
                  "_blank",
                )
              }
            >
              <MessageCircle />
              Chat WhatsApp
            </Button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-brand-deep text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-extrabold">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-foreground text-primary">
                <Leaf className="h-4 w-4" />
              </span>
              UD.Khazanah
            </div>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              Produk herbal Indonesia untuk kebutuhan eceran hingga partai besar.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Music2, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#kontak"
                  aria-label="Media sosial HerbaNusa"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-primary-foreground/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Produk"
            // items={["Madu", "Habbatussauda", "Sari Kurma", "Minyak Zaitun", "Herbal Kapsul"]}
            items={["Herbal Kapsul"]}
          />
          {/* <FooterCol title="Grosir" items={["Paket Grosir", "Skema Harga", "Minta Penawaran", "Pengiriman Partai Besar"]} /> */}
          <FooterCol
            title="Bantuan & Kontak"
            items={[
              // "Cara Pemesanan",
              // "Pengiriman",
              "WhatsApp: 082296623349",
              // "halo@herbanusa.id",
            ]}
          />
        </div>
        <div className="border-t border-primary-foreground/15">
          <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} UD.Khazanah. Produk herbal untuk menjaga kebugaran, bukan
            pengganti pengobatan medis.
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold uppercase tracking-wide">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
        {items.map((i) => (
          <li key={i}>
            <a href="#kontak" className="transition-colors hover:text-primary-foreground">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

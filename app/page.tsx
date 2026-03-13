"use client";

import { useState } from "react";

type Product = {
  slug: string;
  name: string;
  image: string;
  description: string;
};

const companyText = {
  about: [
    "Chin Boon Foodstuff Trading was established in 1989 by Mr. Phua Koon Heng to meet the increasing demand for freshly made noodle products.",
    "For the past 18 years, we have been dedicating continuous effort to improve the taste and quality of our noodles besides daily production. We are the first to venture into full-scale automation using modern technologies. We replaced small manually-operated machineries with large-scale automated production line. This streamlines our manufacturing process to meet the growing demands while ensuring good quality control of our noodle.",
    "Consistency in the quality of the noodle is maintained daily under high standards of hygiene. As our modern machineries are custom-designed and specially tuned by our founder, Mr. Phua Koon Heng who has more than 40 years of noodle making experience, it gives our noodle the unique Chin Boon trademark taste and texture.",
    "We also ensure the freshness of our noodle by speedy delivery to our customers.",
  ],
  productsIntro:
    "We have always prided ourselves for being the purveyor of premium quality products. All our products are made from high grade flour supplied by renowned flour mills and they are completely GM (Genetically Modified) free with no added preservatives. In addition, our products are also HALAL certified by MUIS.",
};

const products = [
  {
    slug: "fishball-noodles",
    name: "Fishball Noodles",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1200&q=80",
    description:
      "A springy noodle option that pairs well with fishball soup and dry-style servings. Designed for good bite, smooth texture, and dependable consistency for daily foodservice use.",
  },
  {
    slug: "mini-hotpot-noodles",
    name: "Mini Hotpot Noodles",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
    description:
      "Made for hotpot and soup applications, these noodles hold their texture well in broth and cook quickly, making them suitable for restaurants and home dining alike.",
  },
  {
    slug: "wanton-noodles",
    name: "Wanton Noodles",
    image:
      "https://images.unsplash.com/photo-1512003867696-6d5ce6835040?auto=format&fit=crop&w=1200&q=80",
    description:
      "Classic wanton noodles with a firm and pleasant bite. Suitable for dry sauce preparations or light broth dishes, with a familiar texture customers enjoy.",
  },
  {
    slug: "fried-noodles",
    name: "Fried Noodles",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80",
    description:
      "Created for stir-fried dishes, these noodles are balanced for texture, flavour absorption, and cooking stability in high-heat preparation.",
  },
  {
    slug: "wanton-skin",
    name: "Wanton Skin",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    description:
      "Thin and versatile wanton skin suitable for wrapping dumplings and fried or soup-based applications, offering flexibility and consistent quality.",
  },
  {
    slug: "halal-noodles",
    name: "Halal Noodles",
    image:
      "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80",
    description:
      "Prepared to meet halal requirements while maintaining the same Chin Boon focus on taste, texture, hygiene, and dependable product quality.",
  },
  {
    slug: "mee-hoon-kueh",
    name: "Mee-Hoon Kueh",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=80",
    description:
      "A comforting product suited for traditional soup dishes, made to deliver a soft yet satisfying texture with fresh handmade character.",
  },
  {
    slug: "white-noodles",
    name: "White Noodles",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=80",
    description:
      "A versatile everyday noodle that works across a wide range of recipes, from soups to stir-fries, offering a clean taste and reliable finish.",
  },
];

const factorySteps = [
  {
    title: "1. Ingredients Mixing",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    description:
      "High grade flour and selected ingredients are measured and mixed carefully to achieve the right balance for texture, flavour, and product consistency.",
  },
  {
    title: "2. Dough Forming",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
    description:
      "The mixed ingredients are brought together into dough, creating the foundation for smooth structure and uniform quality across every batch.",
  },
  {
    title: "3. Dough Flattening",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    description:
      "The dough is rolled and flattened evenly to prepare it for shaping, helping maintain consistent thickness and texture in the finished noodle.",
  },
  {
    title: "4. Dough Cutting",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    description:
      "The final sheet is cut into noodle strands or wrappers according to the product type, completing the production process with precision and care.",
  },
];

function NavButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        active
          ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20"
          : "text-slate-600 hover:bg-stone-100 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

function ContactButtons() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="https://wa.me/6586885329"
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        Contact via WhatsApp
      </a>
      <a
        href="https://mail.google.com/"
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-900 hover:text-slate-900"
      >
        Contact via Email
      </a>
    </div>
  );
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: (slug: string) => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(product.slug)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(product.slug);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
        <p className="mt-4 text-sm font-semibold text-amber-700">View product →</p>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.16),transparent_28%),radial-gradient(circle_at_left,rgba(148,163,184,0.18),transparent_24%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">
            Established in 1989
          </p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Fresh noodles made with experience, precision, and consistency.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-8 text-slate-700 md:text-lg">
            {companyText.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <div className="w-full rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] md:p-8">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-amber-50 via-white to-stone-100 p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="text-sm text-slate-500">Founded</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">1989</p>
                </div>
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="text-sm text-slate-500">Craftsmanship</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">40+ Years</p>
                </div>
                <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:col-span-2">
                  <p className="text-sm text-slate-500">Focus</p>
                  <p className="mt-2 text-lg font-medium text-slate-900">
                    Freshly made noodle products with quality control, hygiene, and speedy delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsPage({ onOpenProduct }: { onOpenProduct: (slug: string) => void }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1600&q=80"
            alt="Premium noodles"
            className="h-[320px] w-full object-cover md:h-[420px]"
          />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-slate-700 md:text-lg">
          {companyText.productsIntro}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-emerald-600 bg-white text-center shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700">Halal</p>
              <p className="text-xs font-semibold text-slate-700">Certified</p>
            </div>
          </div>
          <p className="text-sm font-medium text-slate-600">HALAL certified by MUIS</p>
        </div>
      </div>

      <div className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Our products</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Explore our noodle range</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} onOpen={onOpenProduct} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductDetailPage({ product, onBack }: { product: Product; onBack: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
      <button
        onClick={onBack}
        className="mb-8 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
      >
        ← Back to Products
      </button>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-lg">
          <img src={product.image} alt={product.name} className="h-full min-h-[340px] w-full object-cover" />
        </div>
        <div className="flex items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Product details</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">{product.name}</h2>
            <p className="mt-6 text-base leading-8 text-slate-700 md:text-lg">{product.description}</p>
            <div className="mt-8 rounded-[1.5rem] border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Enquire about this product</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Contact Chin Boon Foodstuff Trading directly for supply enquiries, product availability, and business orders.
              </p>
              <ContactButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FactoryPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Our factory</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">How our noodle production works</h2>
        <p className="mt-5 text-base leading-8 text-slate-700 md:text-lg">
          Our production process is designed to maintain consistency, hygiene, and reliable quality. Here are the four key stages behind our noodle making process.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {factorySteps.map((step) => (
          <div key={step.title} className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
            <img src={step.image} alt={step.title} className="h-64 w-full object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-lg md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Contacts</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">Get in touch with us</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 md:text-lg">
          For product enquiries, supplier requests, and business orders, contact us directly via WhatsApp or email.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <a
            href="https://wa.me/6586885329"
            target="_blank"
            rel="noreferrer"
            className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">WhatsApp</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">+65 8688 5329</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Open a WhatsApp chat directly with the company for fast enquiries.</p>
          </a>

          <a
            href="https://mail.google.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Email</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">companyname@gmail.com</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Open Gmail directly to send an email enquiry to the company.</p>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ChinBoonWebsite() {
  const [page, setPage] = useState("about");
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);

  const selectedProduct = products.find(
    (product) => product.slug === selectedProductSlug
  );

  const openProducts = () => {
    setSelectedProductSlug(null);
    setPage("products");
  };

  const renderPage = () => {
    if (page === "products" && selectedProduct) {
      return <ProductDetailPage product={selectedProduct} onBack={() => setSelectedProductSlug(null)} />;
    }

    if (page === "about") return <AboutPage />;
    if (page === "products") return <ProductsPage onOpenProduct={setSelectedProductSlug} />;
    if (page === "factory") return <FactoryPage />;
    if (page === "contacts") return <ContactPage />;
    return <AboutPage />;
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-700">
              Chin Boon Foodstuff Trading
            </p>
            <h1 className="text-lg font-semibold text-slate-900">Premium Noodle Manufacturer</h1>
          </div>

          <nav className="flex flex-wrap gap-2">
            <NavButton active={page === "about"} onClick={() => { setSelectedProductSlug(null); setPage("about"); }}>
              About Us
            </NavButton>
            <NavButton active={page === "products"} onClick={openProducts}>
              Our Products
            </NavButton>
            <NavButton active={page === "factory"} onClick={() => { setSelectedProductSlug(null); setPage("factory"); }}>
              Our Factory
            </NavButton>
            <NavButton active={page === "contacts"} onClick={() => { setSelectedProductSlug(null); setPage("contacts"); }}>
              Contacts
            </NavButton>
          </nav>
        </div>
      </header>

      <main>{renderPage()}</main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>Copyright 2007 @ Chin Boon Foodstuff Trading. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => {
                setSelectedProductSlug(null);
                setPage("about");
              }}
              className="hover:text-slate-800"
            >
              About us
            </button>
            <button
              type="button"
              onClick={openProducts}
              className="hover:text-slate-800"
            >
              Our products
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedProductSlug(null);
                setPage("factory");
              }}
              className="hover:text-slate-800"
            >
              Our factory
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedProductSlug(null);
                setPage("contacts");
              }}
              className="hover:text-slate-800"
            >
              Contacts
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

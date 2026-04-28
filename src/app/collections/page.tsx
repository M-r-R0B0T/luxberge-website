"use client";

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

// Dummy product data
const PRODUCTS = [
  {
    id: "kallos-mixer",
    name: "Kallos Mixer",
    price: "$1,250",
    desc: "Single-handle deck mount in solid brass.",
    category: "Faucets",
    mounting: "Deck-Mounted",
    finishes: ["Matte Black", "Brushed Nickel"],
    badge: "NEW RELEASE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQN639ZX6wo7V1XXoW8gedJJOKFJeaVAQzToddwgWIaG0oKOsnRCmap1UQ3KIukFIKKH9jrIL9Dw1f_NmSwU3TX7W5edqUhYAUlOiOefOWP5HErQWAh-NBGdfvFfCZH8-u_mHUN-A5VmtW6yzr8cvAkr_GGymv8g-s0iApls4xBpvbE7FxY7dL0qxCnykMKQ-GWOA6KaqQhZlGjsdNxVUFotltT2Zv9qU9vhacFtsKrDvWM-U-uzB_9bekKuOUzA09u09p0xoh2Y52",
    colSpan: 1,
  },
  {
    id: "strata-vessel",
    name: "Strata Vessel",
    price: "$890",
    desc: "Ultra-thin edge ceramic countertop basin.",
    category: "Basins",
    mounting: "Deck-Mounted",
    finishes: ["Gloss White", "Matte Charcoal"],
    badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_rtienuwHDXnkNHTcYOvbQE_qykOlh8WLLoAqxssKCscFhqL3lXqKXAcaXeXqc2LHsw6789PoFblRQcnAkOdvqeGNJhsnzu-Ax4pxpS5M3X6ciTrsjI-xNPNj0T_LdRpNQPLntWgpKBuN-QJ-gkj7Y0fiAIORmD_wc5OZOniA6edWoThCM_tWGKR8HV4D2c_1In0901oTlFir8xztAM6I3RJand3uIahSU0H7ULsVnqSvbTAtf--xCeuSFfEHKNyf2w2DGHJhSUoC",
    colSpan: 1,
  },
  {
    id: "aero-wall-hung",
    name: "Aero Wall-Hung",
    price: "$2,100",
    desc: "Rimless technology combined with a concealed fastening system. The epitome of modern hygiene and architectural integration.",
    category: "Toilets",
    mounting: "Wall-Mounted",
    finishes: ["Gloss White"],
    badge: "BEST SELLER",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDogwSLcMvgWV_lbxM0Iit10CHxS4xyVBH9O1Zul8SNb4NE_M7oI9bIqWm1Hvl3c_5LhsYp7URuusvNIYH8s7RuNXBsukHChpMq_CCayeS6pgxgBVoHyuGR7V5OtEZzpRGpiLnqKaUrFNliRrfOsrNrr_Uhs0opm48732bKBnaEaoIMkfwY1EMKudZ9dDprmyhIoBIUccs1I_NvtUIfswY-7QADzPfmJfVQUNELaRzM7Ahz5rSInyn6xha7yTVoO3AT7D8d5AeLd3Uc",
    colSpan: 2,
  },
  {
    id: "monolith-tub",
    name: "Monolith Tub",
    price: "$6,500",
    desc: "Solid surface freestanding soaking tub.",
    category: "Basins",
    mounting: "Freestanding",
    finishes: ["Matte White"],
    badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvJMxWRo7b0q5dPa69owAcpDIthsM8SaBQQEkCXARGHJlWEM8ZbJ1wADa3lrHKGj1Df7edvw2p9wTCoPv4e5KJlxr7QzPMBlRcIewibo233NlhQO39_fXA_7JZGzbEWkv3S-DSk82XZ7fZN7FMVzlGphqY5VVmt1Wn6-W_Mw-xNqNEO1ZxufuKXij5Cd9XqwEwDjINrJMR-cYOv9EfLQ21zKwJnofSQ9QjECTCEdWtD9oIJzj_JUHXXC9kgPst3jJx1QMeG_Xljr5f",
    colSpan: 1,
  },
  {
    id: "linea-wall-mixer",
    name: "Linea Wall Mixer",
    price: "$950",
    desc: "Concealed two-hole wall-mounted faucet.",
    category: "Faucets",
    mounting: "Wall-Mounted",
    finishes: ["Brushed Nickel", "Polished Chrome"],
    badge: "ECO-FLUSH",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfLAIA3ynCA-dm_GUz5nbdrXmWwuLHJSkysoRccVBu2bo1-LF2mP2wxBXCGUMmGWW7IHsiUrddlmyVvq6fQ7_VdWHx6Oe2pJ_xzZS-HPoY7q94PlhDjPVruxlzfb1HkfQqS0Kd8Yt4V5L8DSxX5cD652IXQEDl9rS4mYkUN2xPWU8LW12nlw2tGcr8Y6PwrM_M_zaG2gFmfUq8bCexdAyWJjVvnp4-F_XSenJUWK-R2SovROo3oLOOKWxT1b7Z5xHhGXcTXDt1KN3g",
    colSpan: 1,
  }
];

function CollectionsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam || null);
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([]);
  const [selectedMounting, setSelectedMounting] = useState<string | null>(null);

  // Sync state if URL changes
  useEffect(() => {
    setSelectedCategory(categoryParam || null);
  }, [categoryParam]);

  const toggleFinish = (finish: string) => {
    setSelectedFinishes(prev => 
      prev.includes(finish) ? prev.filter(f => f !== finish) : [...prev, finish]
    );
  };

  const toggleMounting = (mount: string) => {
    setSelectedMounting(prev => prev === mount ? null : mount);
  };

  // Filter products
  const filteredProducts = PRODUCTS.filter(p => {
    if (selectedCategory && p.category !== selectedCategory) return false;
    if (selectedMounting && p.mounting !== selectedMounting) return false;
    if (selectedFinishes.length > 0) {
      if (!p.finishes.some(f => selectedFinishes.includes(f))) return false;
    }
    return true;
  });

  return (
    <>
      <NavBar />
      {/* Header Section */}
      <header className="w-full border-b border-primary max-w-[1920px] mx-auto">
        <div className="px-12 py-32 flex flex-col items-center text-center">
          <p className="font-label-caps text-label-caps text-secondary mb-6 tracking-widest">ARCHITECTURAL HARDWARE</p>
          <h1 className="font-headline-xl text-headline-xl text-primary uppercase max-w-4xl">The Master Collection</h1>
          <p className="font-body-lg text-body-lg text-secondary mt-8 max-w-2xl mx-auto">
            Precision engineering meets minimalist geometry. Curated sanitaryware designed for the uncompromising modern sanctuary.
          </p>
        </div>
      </header>

      {/* Main Catalog Area: 12-Column Blueprint Grid */}
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 border-b border-primary">
        
        {/* Sidebar Filters (3 Columns) */}
        <aside className="col-span-12 md:col-span-3 border-r border-primary bg-surface-container-lowest md:block">
          <div className="sticky top-[100px] p-12">
            <div className="mb-16">
              <h2 className="font-label-caps text-label-caps text-primary border-b border-primary pb-4 mb-6">CATEGORY</h2>
              <ul className="space-y-4">
                <li>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full flex justify-between items-center font-body-md text-body-md group ${selectedCategory === null ? 'text-primary font-bold' : 'text-secondary'}`}
                  >
                    <span className="group-hover:underline underline-offset-4">All Collections</span>
                    <span className="text-secondary font-normal text-sm">{PRODUCTS.length}</span>
                  </button>
                </li>
                {['Faucets', 'Basins', 'Toilets'].map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full flex justify-between items-center font-body-md text-body-md group ${selectedCategory === cat ? 'text-primary font-bold underline underline-offset-4' : 'text-secondary'}`}
                    >
                      <span className="group-hover:text-primary transition-colors">{cat}</span>
                      <span className="text-secondary font-normal text-sm">{PRODUCTS.filter(p => p.category === cat).length}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-16">
              <h2 className="font-label-caps text-label-caps text-primary border-b border-primary pb-4 mb-6">FINISH</h2>
              <div className="flex flex-wrap gap-3">
                {['Matte Black', 'Brushed Nickel', 'Polished Chrome'].map(finish => {
                  const isActive = selectedFinishes.includes(finish);
                  return (
                    <button 
                      key={finish}
                      onClick={() => toggleFinish(finish)}
                      className={`px-4 py-2 border border-primary font-label-caps text-label-caps transition-colors ${isActive ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-primary hover:bg-surface-container'}`}
                    >
                      {finish.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-label-caps text-label-caps text-primary border-b border-primary pb-4 mb-6">MOUNTING</h2>
              <ul className="space-y-4">
                {['Wall-Mounted', 'Deck-Mounted', 'Freestanding'].map(mount => {
                  const isActive = selectedMounting === mount;
                  return (
                    <li key={mount}>
                      <label className="flex items-center gap-4 cursor-pointer group" onClick={() => toggleMounting(mount)}>
                        <div className={`w-4 h-4 border border-primary flex items-center justify-center transition-colors ${isActive ? 'bg-primary' : 'group-hover:bg-surface-container-high'}`}>
                          {isActive && <span className="material-symbols-outlined text-white text-[12px] font-bold">check</span>}
                        </div>
                        <span className={`font-body-md text-body-md transition-colors ${isActive ? 'text-primary' : 'text-secondary group-hover:text-primary'}`}>
                          {mount}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid (9 Columns) */}
        <main className="col-span-12 md:col-span-9 grid grid-cols-1 lg:grid-cols-2 bg-primary gap-px">
          {/* Grid lines are formed by 1px gaps exposing the background color, creating perfect geometric seams */}
          
          {filteredProducts.map((product) => (
            <article 
              key={product.id}
              className={`bg-surface-container-lowest flex flex-col ${product.colSpan === 2 ? 'lg:col-span-2 lg:flex-row' : ''} group cursor-pointer hover:bg-surface-bright transition-colors duration-500`}
            >
              <Link href={`/products/${product.id}`} className={`relative p-12 ${product.colSpan === 2 ? 'aspect-square lg:aspect-auto lg:w-1/2' : 'aspect-[4/3]'} flex items-center justify-center overflow-hidden border-b ${product.colSpan === 2 ? 'lg:border-b-0 lg:border-r' : ''} border-primary`}>
                {product.badge && (
                  <span className="absolute top-6 left-6 border border-primary px-3 py-1 font-label-caps text-label-caps text-primary bg-surface-container-lowest z-10">{product.badge}</span>
                )}
                <img 
                  className={`object-contain ${product.colSpan === 2 ? 'w-3/4 h-3/4' : 'w-full h-full max-w-[75%] max-h-[75%]'} mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out`} 
                  alt={product.name} 
                  src={product.image}
                />
              </Link>
              <div className={`p-8 ${product.colSpan === 2 ? 'lg:p-12 lg:w-1/2 justify-center' : 'flex-grow justify-between'} flex flex-col`}>
                <div>
                  <div className={`flex justify-between items-start ${product.colSpan === 2 ? 'mb-4' : 'mb-2'}`}>
                    <Link href={`/products/${product.id}`}>
                      <h3 className={`${product.colSpan === 2 ? 'font-headline-lg text-headline-lg' : 'font-headline-md text-headline-md'} text-primary uppercase hover:underline underline-offset-4`}>{product.name}</h3>
                    </Link>
                    <span className={`${product.colSpan === 2 ? 'font-body-lg text-body-lg' : 'font-body-md text-body-md'} text-primary`}>{product.price}</span>
                  </div>
                  <p className={`font-body-md text-body-md text-secondary ${product.colSpan === 2 ? 'mt-4 max-w-md leading-relaxed' : 'mt-2'}`}>
                    {product.desc}
                  </p>
                </div>
                {product.colSpan === 2 ? (
                  <div className="mt-12">
                    <Link href={`/products/${product.id}`} className="px-8 py-4 border border-primary bg-transparent text-primary font-label-caps text-label-caps hover:bg-primary hover:text-on-primary transition-colors uppercase tracking-widest w-fit inline-block">
                      View Technical Specs
                    </Link>
                  </div>
                ) : (
                  <div className="mt-8 flex gap-2">
                    {product.finishes.map(f => {
                      let bgClass = "bg-white";
                      if (f.includes("Black")) bgClass = "bg-black";
                      if (f.includes("Nickel") || f.includes("Steel")) bgClass = "bg-[#d4d4d4]";
                      if (f.includes("Chrome")) bgClass = "bg-[#e6e6e6]";
                      if (f.includes("Charcoal")) bgClass = "bg-[#2a2a2a]";

                      return (
                        <div key={f} className={`w-6 h-6 ${bgClass} border border-outline`} title={f}></div>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-span-1 lg:col-span-2 p-12 text-center bg-surface-container-lowest flex flex-col items-center justify-center min-h-[400px]">
              <span className="material-symbols-outlined text-4xl mb-4 text-secondary">search_off</span>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">No products found</h3>
              <p className="font-body-md text-body-md text-secondary">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedFinishes([]);
                  setSelectedMounting(null);
                }}
                className="mt-8 px-6 py-2 border border-primary font-label-caps text-label-caps text-primary hover:bg-primary hover:text-on-primary transition-colors"
              >
                CLEAR ALL FILTERS
              </button>
            </div>
          )}

        </main>
      </div>
      <Footer />
    </>
  );
}

export default function Collections() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading collections...</div>}>
      <CollectionsContent />
    </Suspense>
  );
}

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <NavBar />
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-black">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 bg-surface-container">
            {/* Using img for raw HTML port, could be upgraded to next/image later if optimized */}
            <img
              className="w-full h-full object-cover object-center"
              alt="Close up of a sleek, matte black modern faucet pouring water into a pristine white minimalist ceramic basin, high contrast architectural lighting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQi1lTG7N4qHbGvcLXzjmSr6JY4wskpiN2OCCEcLXb91ADJCIDWw5ZyzSB0M1PcIVAUlMZIcgKz1egFVhJA15omuFByMM2ujC60MS0r0llU9xRfmfInJ95hCxy-Goblltb-_mfiqvngVDLAg5lt3MxVstxs5bMhE7s5nYvrkxpXuXDklHGga91uQjV9Bii9g3KDdkiQEMyNF_CbrtSxe_c7lTW7HCKBpy8qJll5Q3fdBU5W6jefUshKocdawNEcUBR108lzDUKXJmU"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-gutter w-full max-w-7xl mx-auto">
            <h1 className="font-headline-xl text-headline-xl text-on-primary mb-6 max-w-4xl tracking-tighter">
              FORM FOLLOWS FUNCTION.
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/90 mb-12 max-w-2xl">
              Architectural precision meets contemporary luxury. Discover the quiet confidence of high-end engineering.
            </p>
            <div className="flex gap-6">
              <Link href="/collections" className="bg-primary text-on-primary font-label-caps text-label-caps px-8 py-4 uppercase tracking-widest hover:bg-surface-container-lowest hover:text-primary border border-primary transition-colors duration-300">
                EXPLORE COLLECTIONS
              </Link>
              <Link href="/products/axiom-mono" className="bg-transparent border border-on-primary text-on-primary font-label-caps text-label-caps px-8 py-4 uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-colors duration-300 inline-block">
                TECHNICAL SPECS
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Collections (Bento Grid) */}
        <section className="py-section-gap px-margin-page bg-surface-container-lowest w-full max-w-[1920px] mx-auto border-b border-black">
          <div className="flex flex-col gap-16">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-black pb-8">
              <h2 className="font-headline-lg text-headline-lg text-primary uppercase">Featured Collections</h2>
              <p className="font-body-md text-body-md text-secondary max-w-md">Curated selections of our finest sanitaryware, designed for spaces that demand absolute clarity and uncompromising quality.</p>
            </div>
            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-unit auto-rows-[400px]">
              {/* Large Feature Card */}
              <div className="md:col-span-8 row-span-2 relative group overflow-hidden border border-black bg-surface-container flex flex-col">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Minimalist modern bathroom interior featuring a freestanding matte black bathtub against a textured concrete wall, natural soft lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtjahw4s-2k0uGTMjvtgLjn3Hi_Xi2_nyBIQhwBZN7gmcELYpkkZxV2pAUu0apmQ-3UMHRk3zq4NnJVLtJyF0BiNPvFKEnzw8FwQ6KGmaMZhTI4nMiY2z4GDfHLHYCQsDtKBvJriFY5nJbTynkGJnbYZ7EbKYQ2UWgMbRbsKM1SfYpPr8Oe3IUQlRNWrwHLN6s0JB-2tPKknbqNu5Gk2EUYyq2ki4QnWWlwauZ9NttrufRWTE0MiwCS-ClcnWLT1x82O6oaiVkwLGJ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="relative z-10 mt-auto p-12 flex flex-col gap-4">
                  <span className="inline-block bg-primary text-on-primary font-label-caps text-label-caps px-3 py-1 uppercase border border-primary w-max">THE MONOLITH SERIES</span>
                  <h3 className="font-headline-md text-headline-md text-on-primary">Structural presence for the modern sanctuary.</h3>
                  <Link href="/collections" className="font-label-caps text-label-caps text-on-primary uppercase flex items-center gap-2 mt-4 hover:underline underline-offset-4">
                    VIEW SERIES <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
              {/* Small Card 1 */}
              <div className="md:col-span-4 row-span-1 relative group overflow-hidden border border-black bg-surface-container flex flex-col">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Close up of an elegant polished chrome wall mounted basin mixer tap over a stark white ceramic sink"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA21hybIFE7U2XsiSV1Y3uRARf6Gfk3G2z_vtkNVDqpcoVU7fZdV_Dm4ofYm5t0WpQej9Fa3hWwX-fHHdfmXBjgm6VJhO3lSJAlQ07Uhf29j_DlbUslIyngCQ9_ZoZeW2yEZKXaMbP0hs0TyudYr3wcRKqPphNjndRLADWTN-rAuyNGPGBN3qNGsXHViYVC1tn_R5ZO5Wd6zUz_e3iDnsnP119uAbC1k5bdT2Jp-EHFbWGL3_dsmpM4sXzpM3NAzOJxpHw4PLaisG-Z"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="relative z-10 flex flex-col justify-between h-full p-8">
                  <div className="flex justify-end">
                    <span className="material-symbols-outlined text-on-primary">water_drop</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-primary mb-2">Aero Faucets</h3>
                    <p className="font-body-md text-body-md text-on-primary/80">Precision fluid dynamics.</p>
                  </div>
                </div>
              </div>
              {/* Small Card 2 */}
              <div className="md:col-span-4 row-span-1 relative group overflow-hidden border border-black bg-surface-container flex flex-col">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Minimalist floating bathroom vanity in pure white with a seamless integrated basin, high contrast geometric composition"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIQQw1-_mVPfylFQZhNFL2wBFO1M-AFFGrwewktyN3kz3vkDiDvH1QWieMzrKfzvJpmVCt90netNfO9CGyqth_K4JzFKPzbQNnwpUDvBE3Jmhmu4yyYWwJl0hFaAYt1M3xVs8pL88oFHc8QW_rLJylxM7tNbjdd2LoDbgBche84mV5ikeWwUU3-1wqxe8H7_qFH7yIU6DprutaK6VO5Lja4OgJRHw5qEBJ7UWhxrzCXQob1wfItYjVCqu0TU_L9WSZ68zcL2qQEHef"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="relative z-10 flex flex-col justify-between h-full p-8">
                  <div className="flex justify-end">
                    <span className="material-symbols-outlined text-on-primary">layers</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-primary mb-2">Linea Basins</h3>
                    <p className="font-body-md text-body-md text-on-primary/80">Seamless integration.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Precision Section */}
        <section className="py-section-gap px-margin-page bg-background w-full max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            {/* Text Column */}
            <div className="md:col-span-5 flex flex-col gap-8 md:pr-12">
              <span className="inline-block border border-black font-label-caps text-label-caps px-3 py-1 uppercase w-max text-primary tracking-widest">ENGINEERING</span>
              <h2 className="font-headline-lg text-headline-lg text-primary uppercase leading-tight">Architectural<br />Precision.</h2>
              <div className="w-12 h-px bg-black"></div>
              <p className="font-body-lg text-body-lg text-secondary">
                Every Luxberge product is conceived not merely as a fixture, but as a critical architectural component. We reject decorative clutter, ensuring every curve, angle, and finish serves a distinct structural purpose.
              </p>
              <ul className="flex flex-col gap-4 mt-4">
                <li className="flex items-center gap-4 border-b border-secondary-fixed-dim pb-4">
                  <span className="material-symbols-outlined text-primary">architecture</span>
                  <span className="font-body-md text-body-md text-primary">Rigorous 12-point quality inspection.</span>
                </li>
                <li className="flex items-center gap-4 border-b border-secondary-fixed-dim pb-4">
                  <span className="material-symbols-outlined text-primary">recycling</span>
                  <span className="font-body-md text-body-md text-primary">Sustainable high-density ceramics.</span>
                </li>
                <li className="flex items-center gap-4 border-b border-secondary-fixed-dim pb-4">
                  <span className="material-symbols-outlined text-primary">precision_manufacturing</span>
                  <span className="font-body-md text-body-md text-primary">Micro-tolerance machining.</span>
                </li>
              </ul>
              <Link href="/about" className="inline-flex items-center gap-2 mt-8 font-label-caps text-label-caps text-primary uppercase border-b border-black pb-1 w-max hover:text-secondary hover:border-secondary transition-colors">
                READ OUR MANIFESTO
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
            {/* Image Column */}
            <div className="md:col-span-7 relative h-[600px] md:h-[800px] w-full border border-black mt-12 md:mt-0">
              <img
                className="w-full h-full object-cover grayscale"
                alt="Abstract close-up shot of a polished metallic plumbing fixture highlighting its geometric precision and flawless surface finish against a stark grey background"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-bkNh1NgWsOalipJmKwJARZpDVIVJZBz334vvnxSmDURJUIJTP8lUwVzlNEH5TfwZ3Gk7ufo-h78_WlvHyDEZYTadcr2A60Qhmgfa2UQC7tblvYXCtR5kcv-5lGf1hgop1oeaOc1qTP554JGNSfyDCoKiVDax7TVidbDmhxmGWXVXQdYgFwBbpqO_9wXFRS0d2PJZtcv2bI9wgriElaySCRr8aEqv04isn_JYg965Rs-J8c3v0SNO4XLzJbdS9fuGeZPBZraktUnO"
              />
              {/* Minimalist Measurement Overlay */}
              <div className="absolute top-8 left-8 border-l border-t border-black w-16 h-16 pointer-events-none"></div>
              <div className="absolute bottom-8 right-8 border-r border-b border-black w-16 h-16 pointer-events-none"></div>
              <div className="absolute bottom-12 left-8 font-label-caps text-label-caps text-primary bg-surface-container-lowest px-2 py-1 border border-black">
                TOLERANCE: ±0.01MM
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

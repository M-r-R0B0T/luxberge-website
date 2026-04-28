"use client";

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductDetail() {
  const [selectedFinish, setSelectedFinish] = useState("MATTE BLACK");
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const finishes = [
    { id: "MATTE BLACK", label: "MATTE BLACK" },
    { id: "CHROME", label: "CHROME" },
    { id: "BRUSHED STEEL", label: "BRUSHED STEEL" },
  ];

  const handleAddToCart = () => {
    addItem({
      id: "axiom-mono",
      name: "Axiom Mono",
      finish: selectedFinish,
      price: "$1,250",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCst_dPyuMPTIK5XpsOPzQI6WF51Bx8SteZl7zSl2_10c50kqBDwLzU_zE3lhJHfBd3AqwIoBbY-_9a-7hQbu-r6Y5Z65gU3-NXtKtqEq2EjForGJsXbAsywMvUQdntrXowr-YaNNlXt3VRgXEzsbaGkWYPRGHIoXq40megYLuXGb96y1h3UpzcTnnuOl76R1iyo4RixVX_O4h37_jsb0E_vdbaA7B1vDlOMnN6pX8z0Y7Hy1E93tQ_vKs8Fjj2YU-Wd-31K8maCOw3"
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <>
      <NavBar />
      <main className="flex-grow w-full max-w-[1920px] mx-auto px-margin-page pt-gutter pb-section-gap">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter min-h-[819px] items-center mb-section-gap">
          <div className="md:col-span-7 h-full w-full bg-surface-container flex items-center justify-center p-unit">
            <img 
              alt={`Axiom Mono in ${selectedFinish}`}
              className="w-full h-[700px] object-cover object-center grayscale contrast-125 transition-opacity duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCst_dPyuMPTIK5XpsOPzQI6WF51Bx8SteZl7zSl2_10c50kqBDwLzU_zE3lhJHfBd3AqwIoBbY-_9a-7hQbu-r6Y5Z65gU3-NXtKtqEq2EjForGJsXbAsywMvUQdntrXowr-YaNNlXt3VRgXEzsbaGkWYPRGHIoXq40megYLuXGb96y1h3UpzcTnnuOl76R1iyo4RixVX_O4h37_jsb0E_vdbaA7B1vDlOMnN6pX8z0Y7Hy1E93tQ_vKs8Fjj2YU-Wd-31K8maCOw3"
            />
          </div>
          <div className="md:col-span-1 hidden md:block"></div>
          <div className="md:col-span-4 flex flex-col justify-center space-y-8 mt-12 md:mt-0">
            <div className="space-y-4 border-b border-primary pb-8">
              <div className="font-label-caps text-label-caps text-secondary uppercase">Axiom Series</div>
              <h1 className="font-headline-xl text-headline-xl text-primary uppercase">Axiom Mono</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Architectural precision defined. The Axiom Mono is engineered from solid brass with a zero-tolerance geometry, delivering a laminar flow that respects the purity of water.
              </p>
            </div>
            <div className="space-y-6 pt-4">
              <div className="flex flex-wrap items-center gap-4">
                {finishes.map((finish) => (
                  <button 
                    key={finish.id}
                    onClick={() => setSelectedFinish(finish.id)}
                    className={`px-3 py-1 border border-primary font-label-caps text-label-caps transition-colors ${
                      selectedFinish === finish.id 
                        ? 'bg-primary text-on-primary' 
                        : 'text-outline border-outline hover:border-primary hover:text-primary'
                    }`}
                  >
                    {finish.label}
                  </button>
                ))}
              </div>
              <button 
                onClick={handleAddToCart}
                className="w-full bg-primary text-on-primary py-4 font-label-caps text-label-caps hover:bg-surface-container-lowest hover:text-primary transition-colors border border-primary flex items-center justify-center gap-2"
              >
                {isAdded ? (
                  <><span className="material-symbols-outlined text-lg">check</span> ADDED TO QUOTE</>
                ) : (
                  "ADD TO QUOTE"
                )}
              </button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap">
          <div className="md:col-span-4">
            <h2 className="font-headline-lg text-headline-lg text-primary uppercase sticky top-32 mb-8 md:mb-0">Technical<br/>Specifications</h2>
          </div>
          <div className="md:col-span-8 flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between py-6 border-t border-primary">
              <span className="font-label-caps text-label-caps text-secondary uppercase mb-2 sm:mb-0">Material</span>
              <span className="font-headline-md text-headline-md text-primary">Solid Brass</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between py-6 border-t border-outline">
              <span className="font-label-caps text-label-caps text-secondary uppercase mb-2 sm:mb-0">Flow Rate</span>
              <span className="font-headline-md text-headline-md text-primary">1.2 GPM Eco-Flow</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between py-6 border-t border-outline">
              <span className="font-label-caps text-label-caps text-secondary uppercase mb-2 sm:mb-0">Cartridge</span>
              <span className="font-headline-md text-headline-md text-primary">Precision Ceramic Disc</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between py-6 border-t border-outline">
              <span className="font-label-caps text-label-caps text-secondary uppercase mb-2 sm:mb-0">Mounting</span>
              <span className="font-headline-md text-headline-md text-primary">Single Hole Deck Mount</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between py-6 border-t border-outline border-b">
              <span className="font-label-caps text-label-caps text-secondary uppercase mb-2 sm:mb-0">Certification</span>
              <span className="font-headline-md text-headline-md text-primary">WaterSense, CalGreen</span>
            </div>
          </div>
        </section>

        <section className="w-full h-[600px] bg-surface-container relative">
          <img 
            alt="Faucet in bathroom context" 
            className="w-full h-full object-cover grayscale contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRNEZko41R1lscYtvkn5uJC5BvZ9mSAAQNyXeVRphcgN6tjqDECakBxt6gx9HWUAiVwZJuxTDtijhq9kAZXHP5ed54yFSc7ImPDOMslXxOpQNHMgbEurs5S1GrILCm27JqpnpeP0lPv4wPwANTtET5N9gHYdryy5CGqHj-a1UjG1YWkmqJsGK9KNbsC_Vmx1ZJ4K17I8dX9okHJ2_K4hPCJyJcAq1YtTwyaTTFBFSo12A_GlizlrInLyUcdzJfh3tzlZWJ4_AVhMt7"
          />
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center p-12">
            <h3 className="font-headline-xl text-headline-xl text-surface-container-lowest text-center max-w-4xl mix-blend-difference">
              FORM FOLLOWS FUNCTION.
            </h3>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

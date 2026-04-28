import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <NavBar />
      <main>
        {/* Hero Section */}
        <section className="max-w-[1920px] mx-auto px-margin-page py-section-gap grid grid-cols-12 gap-gutter items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
            <h1 className="font-headline-xl text-headline-xl text-primary mb-8 uppercase">Engineered<br/>Purity.</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              We believe that true luxury lies in the absolute absence of the unnecessary. Luxberge creates sanitaryware that acts as architectural sculpture.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 h-[614px] lg:h-[819px] bg-surface-container mt-12 lg:mt-0">
            <img 
              alt="Minimalist bathroom architecture" 
              className="w-full h-full object-cover grayscale contrast-125" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJGlv-TJFehpggkjNeh9J0oQBI0n_I0vV4PY1ju14HsLbS9S6G5S3DozC22jTDOqUHfH0VuNqmblhatgOivMhSNauDHECwss4nnwzlPWkL6fQefZxG2Sv72kAHl11yXmnGisAmu2M5bXh_CYHokpnaK314GN7_q6WcUZ2jfa9nnjhKe7jLvqmyZfRh67uMYh9yVK9hzK9qqRATgLIwK1OjjxG27Mu_TIiI3T88pQ524J9sKF1RPTrX-FFRiFMWE4p4Jf-oS-4jxUy2"
            />
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="max-w-[1920px] mx-auto px-margin-page pb-section-gap">
          <div className="border-t border-primary pt-8 grid grid-cols-12 gap-gutter">
            <div className="col-span-12 md:col-span-4">
              <h2 className="font-label-caps text-label-caps text-primary uppercase mb-4 md:mb-0">01 / The Philosophy</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <h3 className="font-headline-lg text-headline-lg text-primary mb-8 uppercase max-w-3xl">Form Follows Excellence.</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Every curve, every angle, and every finish is the result of rigorous mathematical calculation. Founded on the principles of Bauhaus minimalism, Luxberge rejects decorative clutter.
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We ensure every element serves a functional or structural purpose. This is the quiet confidence of high-end engineering, designed for spaces that demand perfection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Precision Bento */}
        <section className="max-w-[1920px] mx-auto px-margin-page pb-section-gap">
          <div className="grid grid-cols-12 gap-[1px] bg-primary border border-primary">
            {/* Large Image Block */}
            <div className="col-span-12 lg:col-span-8 h-[512px] lg:h-[716px] bg-surface-container-lowest relative group overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale contrast-150 transition-transform duration-1000 group-hover:scale-105" 
                alt="Macro close-up shot of a pristine chrome luxury faucet handle" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlu04zNx5qjA3Yp9supOYsY3_LNtJdcyzFXztKqPzTPKbPpJMeWnoysyDO2KkODEWbOx-FsMMDx-PVRkUH0uLaT0kih_NSN8vBo6tD_s-8AjoxM3WkVJiPPI2dmiRY2vHrBbHN8___nrNVSq9laAgGKTMkmYFSnIvhc_GL0Gl-RIUPKinOjE4IVIGPkyqnz-Dn0RZ5B6HT7P8AINvzEUad4IRRpJrKqc3_BqefriFfHb48SLvzLcjHSmff_p1zgaGWV0f0YMu5EJ7q"
              />
              <div className="absolute inset-0 border-[1px] border-primary/20 m-4 pointer-events-none"></div>
            </div>
            {/* Text Blocks */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-[1px] bg-primary">
              <div className="bg-surface-container-lowest p-12 flex-1 flex flex-col justify-end min-h-[300px]">
                <span className="font-label-caps text-label-caps text-secondary mb-4 uppercase">Material Integrity</span>
                <h4 className="font-headline-md text-headline-md text-primary uppercase mb-4">Aerospace<br/>Grade.</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Forged from solid brass and finished with proprietary vapor deposition techniques ensuring lifelong durability.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-12 flex-1 flex flex-col justify-end min-h-[300px]">
                <span className="font-label-caps text-label-caps text-secondary mb-4 uppercase">Manufacturing</span>
                <h4 className="font-headline-md text-headline-md text-primary uppercase mb-4">Micron<br/>Tolerance.</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  CNC machined to tolerances invisible to the naked eye, guaranteeing frictionless operation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section className="max-w-[1920px] mx-auto px-margin-page pb-section-gap grid grid-cols-12 gap-gutter items-stretch">
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1 h-[512px] lg:h-auto bg-surface-container mt-12 lg:mt-0">
            <img 
              className="w-full h-full object-cover grayscale contrast-125" 
              alt="Abstract black and white architectural detail showing a precise stream of water" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgK0xo8WqzyadW1wqBW-WS0MDpHqHJ3bNY7-jzFLjsU9VDdoYSpRylngeXPqNS28OHyYakDL8gKRiNACkdqrXTW-A86qNO72XMDWZzXUj3PByiSpTqzOxrmiyQZ94gOieL6PaOMMdjC2BsIzZLcmo62XpEd9WqnAAbTTJ9OK3-XaKibbHVao4I9YpXBYSDZqPXcl-ZPamdV0ih5liUnZ39rb9oZEYUDleSS1492Zja1fWnpFsN9rAQ3CE8-7vICGYI3HF_vDLFs2HA"
            />
          </div>
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-primary pt-8 lg:pt-0 lg:pl-margin-page">
            <h2 className="font-label-caps text-label-caps text-primary mb-8 uppercase">02 / Sustainability</h2>
            <h3 className="font-headline-lg text-headline-lg text-primary mb-8 uppercase">Conservation<br/>By Design.</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-12 max-w-md">
              True architectural permanence respects the environment it inhabits. Our proprietary fluid dynamics technologies are engineered to radically conserve water resources without ever compromising the tactile luxury experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="border border-primary px-6 py-3">
                <span className="font-label-caps text-label-caps text-primary uppercase">ECO-FLUSH SYSTEM</span>
              </div>
              <div className="border border-primary px-6 py-3">
                <span className="font-label-caps text-label-caps text-primary uppercase">LEAD-FREE BRASS</span>
              </div>
              <div className="border border-primary px-6 py-3">
                <span className="font-label-caps text-label-caps text-primary uppercase">ZERO-EMISSION PROD</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

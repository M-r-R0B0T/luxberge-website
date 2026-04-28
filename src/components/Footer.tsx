import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black dark:bg-zinc-950 text-white dark:text-zinc-100 uppercase tracking-widest text-xs border-t border-zinc-800 w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-12 py-16 max-w-[1920px] mx-auto">
        {/* Copyright or Logo */}
        <div className="text-xl font-bold tracking-[0.4em] text-white mb-8 md:mb-0 hidden md:block">
          LUXBERGE
        </div>
        <div className="mb-8 md:mb-0 text-zinc-300 md:hidden">
            © 2026 LUXBERGE. ARCHITECTURAL PRECISION.
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-8 md:mb-0">
          <Link href="/about" className="text-zinc-300 hover:text-white transition-colors">Sustainability</Link>
          <Link href="/about" className="text-zinc-300 hover:text-white transition-colors">Technical Specs</Link>
          <Link href="/about" className="text-zinc-300 hover:text-white transition-colors">Warranty</Link>
          <a href="mailto:contact@luxberge.com" className="text-zinc-300 hover:text-white transition-colors">Contact</a>
          <Link href="/about" className="text-zinc-300 hover:text-white transition-colors">Press</Link>
        </div>

        {/* Desktop Copyright */}
        <div className="text-center md:text-right text-zinc-300 hidden md:block">
          © 2026 LUXBERGE. ARCHITECTURAL PRECISION.
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { label: 'Signature Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Roastery', href: '#roastery' },
  { label: 'Visit', href: '#reserve' },
];

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleReserve = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#140E0B]/95 backdrop-blur-md border-b border-[#D4AF72]/20'
          : 'bg-gradient-to-b from-[#0F0A08]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-display text-2xl font-semibold tracking-[0.04em] text-[#F3ECE1] transition-colors duration-200 hover:text-[#D4AF72] whitespace-nowrap shrink-0"
        >
          Velvet Roast
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="gold-underline text-sm font-medium tracking-[0.03em] text-[#E5D9C7] transition-colors duration-200 hover:text-[#FAF6F0] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleReserve}
            className="min-h-[40px] cursor-pointer rounded-sm border border-[#D4AF72]/70 bg-[#D4AF72] px-5 py-2 text-xs font-semibold tracking-[0.06em] text-[#140E0B] transition-all duration-200 hover:bg-[#E8C991] hover:border-[#E8C991] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF72] whitespace-nowrap shrink-0"
          >
            Reserve a Table
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#D4AF72]/30 text-[#F3ECE1] transition-colors duration-200 hover:border-[#D4AF72] hover:text-[#D4AF72] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile slide-down panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#D4AF72]/15 bg-[#140E0B] px-6 pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="border-b border-[#D4AF72]/10 py-3.5 text-base font-medium text-[#E5D9C7] transition-colors duration-200 hover:text-[#D4AF72]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleReserve}
              className="mt-5 min-h-[46px] w-full cursor-pointer rounded-sm bg-[#D4AF72] px-6 py-3 text-sm font-semibold tracking-[0.04em] text-[#140E0B] transition-colors duration-200 hover:bg-[#E8C991]"
            >
              Reserve a Table
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

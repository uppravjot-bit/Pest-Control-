import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_LOGO, BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to enquire about your pest control services.'
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#EFE1E1] shadow-[0_6px_24px_-12px_rgba(161,1,1,0.18)]'
          : 'border-b border-[#EFE1E1]/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] rounded-md"
          aria-label="Bareilly Pest Control Home"
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 transition-transform duration-200 group-hover:scale-[1.03] sm:h-12 sm:w-12">
            <img
              src={BRAND_LOGO}
              alt="Bareilly Pest Control BPC Logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-[0.08em] text-[#A10000] sm:text-base">
              BAREILLY
            </span>
            <span className="mt-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#7A0000]">
              PEST CONTROL
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#231717]/80 transition-colors duration-200 hover:text-[#A10000] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#A10000] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16 }}
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#A10000]/30 bg-[#FDF7F7] px-4 py-2.5 text-sm font-semibold text-[#A10000] transition-colors duration-200 hover:border-[#A10000] hover:bg-[#A10000] hover:text-white whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            <span>Call Now</span>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16 }}
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#A10000] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#7A0000] whitespace-nowrap shrink-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.47-8.43Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.05-1.38l-.36-.22-3.74.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.89-9.91 9.89Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
            </svg>
            <span>WhatsApp Us</span>
          </motion.a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#EFE1E1] text-[#A10000] transition-colors hover:bg-[#FDF7F7] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Collapsible Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[#EFE1E1] bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#EFE1E1]/70 py-3.5 text-base font-medium text-[#231717] transition-colors hover:text-[#A10000]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#A10000] px-4 py-2.5 text-sm font-semibold text-[#A10000]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A10000] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

export function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to enquire about pest control services in Bareilly.'
  );

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
      aria-label="Quick Contact Actions"
    >
      {/* Mobile-only compact Floating Call Button */}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call Bareilly Pest Control at ${BUSINESS_INFO.phoneDisplay}`}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-[#7A0000] px-4 text-xs font-semibold text-white shadow-lg shadow-black/20 transition-transform active:scale-95 sm:hidden"
      >
        <Phone className="h-4 w-4 text-[#F5C542]" />
        <span>Call Now</span>
      </a>

      {/* Floating WhatsApp Button with Tooltip & Subtle Pulse Ring */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none mr-3 hidden rounded-lg bg-[#7A0000] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block whitespace-nowrap"
        >
          Chat With Us
        </span>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat With Us on WhatsApp"
          className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#A10000] text-white shadow-[0_10px_25px_-6px_rgba(161,1,1,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#7A0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] focus-visible:ring-offset-2 sm:h-14 sm:w-14"
        >
          {/* Subtle Pulse Ring (respects prefers-reduced-motion in theme.css) */}
          <span
            aria-hidden="true"
            className="bpc-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#A10000]"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="relative z-10 h-7 w-7 fill-current"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.47-8.43Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.05-1.38l-.36-.22-3.74.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.89-9.91 9.89Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

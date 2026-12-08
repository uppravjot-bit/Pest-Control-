import { useState } from 'react';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_LOGO, BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to enquire about your pest control services.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#5A0000] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src={BRAND_LOGO}
                  alt="Bareilly Pest Control BPC Logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-[0.08em] text-white">
                  BAREILLY
                </span>
                <span className="mt-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#F5C542]">
                  PEST CONTROL
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Professional pest management solutions for residential and commercial spaces
              in Bareilly.
            </p>

            {/* Footer CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F5C542] px-5 py-2 text-xs font-bold text-[#5A0000] transition-colors hover:bg-[#f7cf5f] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#A10000] border border-white/20 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7A0000] whitespace-nowrap shrink-0"
              >
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-[#F5C542]">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-white">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-[#F5C542]">
              OUR SERVICES
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-y-2 text-sm text-white/80">
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Anti Termite Management Services
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Wood Borer / Powder Post Beetles
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Sanitization / Disinfection Services
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Rodent, Rats &amp; Bird Management
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Mosquito, Fly &amp; Spider Control
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Bed Bugs, Lizard &amp; General Pest
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-[#F5C542]">
              CONTACT
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="font-semibold text-white">{BUSINESS_INFO.owner}</li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F5C542] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#F5C542]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-[#F5C542]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F5C542]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>© 2026 Bareilly Pest Control. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A0000]/80 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 text-[#231717] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close dialog"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#EFE1E1] text-[#A10000] hover:bg-[#FDF7F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <h3
                id="legal-modal-title"
                className="font-serif-display text-3xl text-[#A10000]"
              >
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>

              {legalModal === 'privacy' ? (
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#6D5F5F]">
                  <p>
                    Bareilly Pest Control respects your privacy. This website does not
                    collect or store your personal form details on an external server.
                  </p>
                  <p>
                    When you submit the WhatsApp enquiry form, your entered name, phone
                    number, service preference, property type, and message are formatted
                    solely on your device to initiate a direct WhatsApp message to{' '}
                    <strong className="text-[#231717]">
                      {BUSINESS_INFO.phoneDisplay}
                    </strong>
                    .
                  </p>
                  <p>
                    Information you choose to share via phone call, WhatsApp, or email (
                    {BUSINESS_INFO.email}) is used strictly to respond to your pest
                    control enquiry and coordinate service scheduling in Bareilly.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#6D5F5F]">
                  <p>
                    All pest management services by Bareilly Pest Control are provided
                    following direct discussion of property size, pest type, and suitable
                    treatment scope.
                  </p>
                  <p>
                    Pricing, scheduling, and applicability of the 10% OFF promotional
                    offer are confirmed directly by Bareilly Pest Control (
                    {BUSINESS_INFO.owner}) prior to service execution.
                  </p>
                  <p>
                    Customers are requested to follow all pre-treatment preparation and
                    post-treatment safety precautions communicated by the service team,
                    including ventilation and keeping children and pets clear of treated
                    areas where advised.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

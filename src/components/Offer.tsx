import { ArrowRight, Phone, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

interface OfferProps {
  onClaimOffer: () => void;
}

export function Offer({ onClaimOffer }: OfferProps) {
  const claimWhatsAppUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to claim the 10% OFF special offer on pest control services in Bareilly.'
  );

  return (
    <section id="offer" className="bg-[#A10000] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#7F0000] px-6 py-12 sm:px-12 sm:py-16 lg:px-16"
        >
          {/* Subtle gold corner architectural accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border-[28px] border-[#F5C542]/12"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F5C542]">
                <Tag className="h-4 w-4" />
                <span>SPECIAL OFFER — LIMITED PROMOTION</span>
              </div>

              <h2 className="font-serif-display mt-4 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Get <span className="text-[#F5C542]">10% OFF</span> on Pest Control
                Services!
              </h2>

              <p className="font-hindi mt-4 text-xl font-semibold text-[#F5C542] sm:text-2xl">
                पेस्ट कंट्रोल सेवाओं पर पाएँ 10% की विशेष छूट!
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Protect your home and workplace while enjoying a special discount. Mention
                this website offer when calling or messaging our team in Bareilly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  type="button"
                  onClick={onClaimOffer}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#F5C542] px-7 py-3.5 text-sm font-bold text-[#5A0000] transition-colors hover:bg-[#f7cf5f] sm:text-base whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Claim Your 10% OFF</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  href={claimWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#A10000] transition-colors hover:bg-[#FDF7F7] sm:text-base whitespace-nowrap shrink-0"
                >
                  <span>WhatsApp Now</span>
                </motion.a>
              </div>
            </div>

            {/* Right-hand clean offer summary */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-[#630000] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#F5C542]">
                  DIRECT BOOKING DESK
                </p>
                <p className="font-serif-display mt-2 text-5xl text-white tabular-nums">
                  10% OFF
                </p>
                <p className="mt-2 text-sm text-white/85">
                  Applicable on residential and commercial pest control enquiries in
                  Bareilly.
                </p>
                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-[#F5C542] hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

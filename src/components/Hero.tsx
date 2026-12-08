import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGES, buildWhatsAppUrl } from '../data/siteContent';
import { SafeImage } from './SafeImage';

const HINDI_HEADLINE = 'कीटों से सुरक्षा, स्वच्छता से समृद्धि — आज ही कदम बढ़ाएँ।';

export function Hero() {
  const headlineWords = HINDI_HEADLINE.split(' ');

  const whatsappOfferUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to enquire about your pest control services and the 10% OFF offer.'
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#6E0000] text-white lg:min-h-[90vh]"
    >
      {/* Background Photograph with subtle slow zoom */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <SafeImage
          src={IMAGES.heroTechnician}
          alt="Uniformed pest control specialist performing residential anti-termite and perimeter treatment in Bareilly"
          loading="eager"
          className="h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        {/* Measured Deep Crimson Red scrim for WCAG AA+ readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#450000]/95 via-[#7A0000]/84 to-[#A10000]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#450000]/75 via-transparent to-[#450000]/30" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Primary Hero Copy Column */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#F5C542] sm:text-sm"
            >
              TRUSTED PEST CONTROL SERVICES IN BAREILLY
            </motion.p>

            {/* Primary H1 — Hindi Headline with staggered word reveal */}
            <h1 className="font-hindi text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.24] tracking-tight text-white max-w-3xl">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + index * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mr-[0.28em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* English Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-display mt-5 max-w-2xl text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.18] text-white/95"
            >
              Professional Pest Control Solutions for a Safer, Healthier Space.
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Protect your home and workplace from termites, mosquitoes, rats, lizards
              and other unwanted pests with professional pest control solutions from
              Bareilly Pest Control.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#A10000] border border-white/25 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-[#7A0000] sm:text-base whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                <span>Call Now — {BUSINESS_INFO.phoneDisplay}</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                href={whatsappOfferUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#A10000] sm:text-base whitespace-nowrap shrink-0"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </motion.a>
            </motion.div>

            {/* Clean Trust Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.72 }}
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/20 pt-5 text-sm text-white/85"
            >
              <span className="inline-flex items-center gap-2 font-medium text-white">
                <ShieldCheck className="h-4 w-4 text-[#F5C542]" />
                Residential &amp; Commercial Pest Control
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>Bareilly, Uttar Pradesh</span>
            </motion.div>
          </div>

          {/* High-Visibility 10% OFF Promotional Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:justify-self-end"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#F5C542] p-6 text-[#5A0000] shadow-2xl shadow-black/25 sm:p-7">
              <p className="text-xs font-bold tracking-[0.18em] text-[#7A0000]">
                LIMITED PROMOTION
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-serif-display text-5xl font-normal leading-none tracking-tight sm:text-6xl tabular-nums text-[#5A0000]">
                  10% OFF
                </span>
              </div>
              <p className="mt-2 text-sm font-bold tracking-[0.06em] text-[#5A0000]">
                ON PEST CONTROL SERVICES
              </p>
              <p className="font-hindi mt-2 text-sm text-[#5A0000]/90">
                पेस्ट कंट्रोल सेवाओं पर पाएँ 10% की विशेष छूट।
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-[#5A0000]/15 pt-4">
                <a
                  href="#offer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#A10000] underline-offset-4 hover:underline"
                >
                  <span>Claim 10% OFF</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span aria-hidden="true" className="text-[#5A0000]/30">
                  |
                </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-sm font-semibold text-[#5A0000] hover:text-[#A10000] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

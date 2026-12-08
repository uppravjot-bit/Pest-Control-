import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO, FAQ_ITEMS, buildWhatsAppUrl } from '../data/siteContent';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#EFE1E1] bg-[#FDF7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
              Clear Answers Before You Book.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6D5F5F]">
              Have a specific question about your home, shop, or construction site in
              Bareilly? Speak directly with our team for guidance and pricing details.
            </p>

            <div className="mt-8 rounded-2xl border border-[#EFE1E1] bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A10000]">
                NEED DIRECT ASSISTANCE?
              </p>
              <p className="mt-2 text-sm text-[#6D5F5F]">
                Call or WhatsApp Bareilly Pest Control directly for inspection and
                service availability.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A10000] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A0000] tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Bareilly Pest Control, I have a question regarding your pest control services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#EFE1E1] bg-[#FDF7F7] px-5 py-2.5 text-sm font-semibold text-[#A10000] transition-colors hover:border-[#A10000]"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#EFE1E1] rounded-2xl border border-[#EFE1E1] bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const contentId = `faq-answer-${idx}`;
                return (
                  <div key={item.question} className="px-6 sm:px-8">
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleItem(idx)}
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        className="flex w-full items-center justify-between gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] rounded-md cursor-pointer"
                      >
                        <span className="font-sans text-base font-semibold text-[#231717] sm:text-[17px]">
                          <span className="mr-3 text-xs font-semibold text-[#A10000] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {item.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EFE1E1] text-[#A10000] transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 bg-[#A10000] text-white border-[#A10000]'
                              : ''
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={contentId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-7 pr-4 text-sm leading-relaxed text-[#6D5F5F] sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

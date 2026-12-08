import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/siteContent';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIAL_PLACEHOLDERS.length;
  const activeSlide = TESTIMONIAL_PLACEHOLDERS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
              CUSTOMER FEEDBACK
            </p>
            <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
              What Our Customers Say
            </h2>
          </motion.div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial placeholder"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE1E1] bg-white text-[#A10000] transition-colors hover:border-[#A10000] hover:bg-[#A10000] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial placeholder"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE1E1] bg-white text-[#A10000] transition-colors hover:border-[#A10000] hover:bg-[#A10000] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Swipeable Testimonial Slider */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-10 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#EFE1E1] bg-[#FDF7F7] p-7 sm:p-10 lg:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE1E1] pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#A10000] border border-[#EFE1E1]">
                    <Quote className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#A10000]">
                      {activeSlide.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6D5F5F]">
                      {activeSlide.propertyType} · {activeSlide.serviceType}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#6D5F5F] tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(total).padStart(2, '0')}
                </span>
              </div>

              <blockquote className="font-serif-display mt-7 max-w-4xl text-2xl leading-snug text-[#7A0000] sm:text-3xl">
                &ldquo;{activeSlide.quote}&rdquo;
              </blockquote>

              <p className="font-hindi mt-4 text-sm text-[#6D5F5F] sm:text-base">
                {activeSlide.hindiNote}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div
            className="mt-6 flex items-center justify-between gap-4"
            aria-label="Testimonial slides"
          >
            <div className="flex items-center gap-2">
              {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === currentIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-8 bg-[#A10000]'
                      : 'w-2.5 bg-[#EFE1E1] hover:bg-[#A10000]/50'
                  }`}
                />
              ))}
            </div>

            <p className="text-xs text-[#6D5F5F]">
              Verified customer testimonials will be updated here once supplied by
              Bareilly Pest Control clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

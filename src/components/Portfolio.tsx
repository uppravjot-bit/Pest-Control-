import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PORTFOLIO_CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: (typeof PORTFOLIO_CATEGORIES)[number]) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="portfolio" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
              OUR WORK IN ACTION
            </p>
            <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
              Real Solutions for Cleaner Spaces.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6D5F5F] sm:text-base">
            Explore our pest management methods across anti-termite barriers, mosquito
            misting, rodent management, residential care, and commercial inspections.
          </p>
        </motion.div>

        {/* Functional Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter pest control portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#A10000] text-white'
                    : 'border border-[#EFE1E1] bg-[#FDF7F7] text-[#231717]/80 hover:border-[#A10000]/45 hover:text-[#A10000]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Service Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group overflow-hidden rounded-2xl border border-[#EFE1E1] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(161,1,1,0.22)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] cursor-pointer"
                aria-label={`View larger image: ${item.title}`}
              >
                <div className={`${item.aspectClass} w-full overflow-hidden bg-[#FDF7F7]`}>
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#A10000]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
              </button>

              <figcaption className="p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#A10000]">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="text-[#6D5F5F]/50">
                    ·
                  </span>
                  <span className="text-[#6D5F5F]">{item.serviceFocus}</span>
                </div>
                <h3 className="font-serif-display mt-2 text-2xl leading-snug text-[#A10000]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6D5F5F]">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Transparent Photographic Representation Note */}
        <p className="mt-8 text-xs leading-relaxed text-[#6D5F5F]">
          Note: Gallery photographs illustrate standard professional pest management
          techniques, inspection procedures, and equipment usage rather than archived
          client property records.
        </p>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A0000]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#A10000] shadow-sm transition-colors hover:bg-[#A10000] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-[#5A0000]">
                <div className="max-h-[64vh] w-full overflow-hidden">
                  <SafeImage
                    src={activeItem.image}
                    alt={activeItem.alt}
                    fallbackTitle={activeItem.title}
                    className="h-full max-h-[64vh] w-full object-cover"
                  />
                </div>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#A10000] shadow-md transition-colors hover:bg-[#A10000] hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#A10000] shadow-md transition-colors hover:bg-[#A10000] hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#A10000]">
                    {activeItem.category} · {activeItem.serviceFocus}
                  </p>
                  <h3 className="font-serif-display mt-1 text-2xl text-[#A10000] sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm text-[#6D5F5F]">
                    {activeItem.caption}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Bareilly Pest Control, I would like to enquire about ${activeItem.category} in Bareilly.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A10000] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A0000] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

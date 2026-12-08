import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  Bug,
  Check,
  Droplets,
  Eye,
  Feather,
  Home,
  Layers,
  MessageCircle,
  Phone,
  Shield,
  ShieldAlert,
  Target,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUSINESS_INFO,
  SERVICE_CATEGORIES,
  SERVICES_DATA,
  ServiceItem,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Shield> = {
  'wood-borer': Layers,
  'spider-management': Bug,
  'sanitization-disinfection': Droplets,
  'rodent-management': Target,
  'rats-control': ShieldAlert,
  'mosquito-management': Wind,
  'lizard-management': Eye,
  'general-pest-management': Home,
  'fly-management': Zap,
  'crawling-pest-management': Bug,
  'bird-management': Feather,
  'bed-bugs-management': BedDouble,
  'anti-termite-management': Shield,
};

export function Services({ onSelectService }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SERVICE_CATEGORIES)[number]>('All Services');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const visibleServices =
    selectedCategory === 'All Services'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === selectedCategory);

  useEffect(() => {
    if (!activeService) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveService(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeService]);

  const handleBookFromModal = (serviceTitle: string) => {
    setActiveService(null);
    onSelectService(serviceTitle);
  };

  return (
    <section
      id="services"
      className="border-t border-[#EFE1E1] bg-[#FDF7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
              WHAT WE OFFER
            </p>
            <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
              Complete Pest Control Solutions for Every Space.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#6D5F5F]">
            Effective and professional pest management solutions for residential and
            commercial properties across Bareilly.
          </p>
        </motion.div>

        {/* Functional Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter pest control services by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All Services'
                ? SERVICES_DATA.length
                : SERVICES_DATA.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#A10000] text-white'
                    : 'border border-[#EFE1E1] bg-white text-[#231717]/80 hover:border-[#A10000]/45 hover:text-[#A10000]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    isActive ? 'text-[#F5C542]' : 'text-[#6D5F5F]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* 13 Specialized Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Shield;
            const isFeaturedWide =
              service.featured && selectedCategory === 'All Services';
            const waUrl = buildWhatsAppUrl(
              `Hello Bareilly Pest Control, I would like to enquire about ${service.title} in Bareilly.`
            );

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#EFE1E1] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(161,1,1,0.2)] ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''
                }`}
              >
                {/* Photograph Container */}
                <div
                  className={`relative overflow-hidden bg-[#A10000]/5 ${
                    isFeaturedWide
                      ? 'aspect-[16/10] lg:aspect-auto lg:w-[44%] shrink-0'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                      service.imagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5A0000]/35 via-transparent to-transparent opacity-80" />
                </div>

                {/* Card Copy & Actions */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-[#6D5F5F]">
                        <span className="font-semibold tracking-[0.14em] text-[#A10000] tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF7F7] text-[#A10000]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-3 text-2xl leading-snug text-[#A10000] sm:text-[27px]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#6D5F5F] sm:text-[15px]">
                      {service.description}
                    </p>

                    <p className="font-hindi mt-3 text-sm leading-relaxed text-[#7A0000]">
                      {service.hindiText}
                    </p>

                    {isFeaturedWide && (
                      <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-[#EFE1E1] pt-4 sm:grid-cols-3">
                        {service.details.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#231717]/80"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A10000]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE1E1] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A10000] transition-colors hover:text-[#7A0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A10000] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FDF7F7] px-4 py-2 text-xs font-semibold text-[#A10000] transition-colors hover:bg-[#A10000] hover:text-white whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Enquiry</span>
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A0000]/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#A10000] shadow-sm transition-colors hover:bg-[#A10000] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#FDF7F7]">
                <SafeImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#A10000]">
                  SERVICE {activeService.number} · {activeService.category.toUpperCase()}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-serif-display mt-2 text-3xl text-[#A10000] sm:text-4xl"
                >
                  {activeService.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#6D5F5F]">
                  {activeService.description}
                </p>
                <p className="font-hindi mt-3 text-base text-[#7A0000]">
                  {activeService.hindiText}
                </p>

                <div className="mt-6 border-t border-[#EFE1E1] pt-5">
                  <h4 className="font-sans text-sm font-semibold text-[#231717]">
                    What This Service Covers
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeService.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-[#231717]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A10000]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#EFE1E1] pt-6">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(activeService.title)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#A10000] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A0000] cursor-pointer"
                  >
                    <span>Enquire About This Service</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Bareilly Pest Control, I want to enquire about ${activeService.title}. Please share details and the 10% OFF offer.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#A10000] bg-[#FDF7F7] px-6 py-2.5 text-sm font-semibold text-[#A10000] transition-colors hover:bg-[#A10000] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Now</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#EFE1E1] px-5 py-2.5 text-sm font-semibold text-[#A10000] transition-colors hover:border-[#A10000]"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { Building2, ClipboardCheck, Home, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const TRUST_HIGHLIGHTS = [
  {
    icon: Home,
    title: 'Residential Pest Control',
    subtitle: 'Houses, flats & apartments',
  },
  {
    icon: Building2,
    title: 'Commercial Solutions',
    subtitle: 'Offices, shops & godowns',
  },
  {
    icon: Shield,
    title: 'Pre & Post Anti-Termite Treatment',
    subtitle: 'New builds & existing spaces',
  },
  {
    icon: ClipboardCheck,
    title: 'Professional Service Approach',
    subtitle: 'Structured assessment & guidance',
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Key Service Highlights"
      className="border-b border-[#EFE1E1] bg-[#FDF7F7]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#EFE1E1]">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#EFE1E1] text-[#A10000]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#231717] sm:text-[15px]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6D5F5F] sm:text-sm">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

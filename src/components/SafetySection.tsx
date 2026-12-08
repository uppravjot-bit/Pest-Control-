import { HeartHandshake, MessageSquare, ShieldCheck, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

const SAFETY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Treatment-Specific Precautions',
    description:
      'Every service follows product label directions and targeted application practices suited to the specific pest concern.',
  },
  {
    icon: HeartHandshake,
    title: 'Guidance for Children and Pets',
    description:
      'We share clear instructions on keeping children, elders, and pets away from treated surfaces during service and drying intervals.',
  },
  {
    icon: Wind,
    title: 'Proper Ventilation Where Required',
    description:
      'Simple, practical advice on airing out treated rooms and timing re-entry based on the chosen treatment method.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication Before & After Treatment',
    description:
      'You know what to prepare beforehand and what housekeeping precautions to observe afterward—no guesswork.',
  },
];

export function SafetySection() {
  return (
    <section
      id="safety"
      className="border-y border-[#EFE1E1] bg-[#FDF7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Text & 4 Safety Guidelines */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
                HOUSEHOLD CARE &amp; PRECAUTIONS
              </p>
              <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
                Your Family&apos;s Safety Matters.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6D5F5F] sm:text-lg">
                We take household safety seriously. Treatment selection, application and
                recommended precautions should always follow the product label and
                professional guidance.
              </p>
            </motion.div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SAFETY_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-2xl border border-[#EFE1E1] bg-white p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF7F7] text-[#A10000]">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <h3 className="font-sans mt-4 text-base font-semibold text-[#231717]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6D5F5F]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Home Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#EFE1E1] bg-white">
              <SafeImage
                src={IMAGES.cleanHomeSafety}
                alt="Bright, clean, well-ventilated family living room representing household hygiene and care"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5A0000]/90 via-[#A10000]/45 to-transparent p-6 text-white">
                <p className="font-serif-display text-2xl leading-snug">
                  Clean, Comfortable Living Spaces
                </p>
                <p className="mt-1 text-xs text-white/85">
                  Ask our team about treatment-specific precautions before your scheduled
                  visit.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { IMAGES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

const BENEFITS = [
  {
    number: '01',
    title: 'Home & Commercial Solutions',
    description: 'Suitable solutions for residential and commercial properties.',
  },
  {
    number: '02',
    title: 'Multiple Pest Management Services',
    description: 'Solutions for termites, mosquitoes, rats and lizards.',
  },
  {
    number: '03',
    title: 'Family-Conscious Approach',
    description:
      'Treatment planning with attention to household safety and product instructions.',
  },
  {
    number: '04',
    title: 'Pre & Post Anti-Termite Treatment',
    description: 'Solutions for different stages of property construction.',
  },
  {
    number: '05',
    title: 'Customer-Focused Service',
    description:
      "Understand the customer's pest problem before suggesting a suitable treatment.",
  },
  {
    number: '06',
    title: 'Easy Communication',
    description: 'Connect directly with the team through phone or WhatsApp.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading + Authentic Field Photo */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
                WHY BAREILLY PEST CONTROL
              </p>
              <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
                Why Choose Bareilly Pest Control?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6D5F5F]">
                Clear communication, thoughtful assessment, and practical pest management
                tailored to homes and workplaces across Bareilly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 overflow-hidden rounded-2xl border border-[#EFE1E1] bg-[#FDF7F7]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={IMAGES.antiTermite}
                  alt="Technician performing foundation anti-termite barrier treatment with protective gear"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4 text-xs text-[#6D5F5F]">
                <span className="font-medium text-[#A10000]">
                  Dedicated Field Equipment &amp; Methodical Application
                </span>
                <span>Bareilly, U.P.</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Structured 6-Point Benefit Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {BENEFITS.map((benefit, index) => (
              <motion.div
                key={benefit.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#EFE1E1] bg-[#FDF7F7]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A10000]/35 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(161,1,1,0.2)]"
              >
                <div>
                  <span className="font-serif-display text-3xl text-[#A10000] tabular-nums">
                    {benefit.number}
                  </span>
                  <h3 className="font-sans mt-3 text-lg font-semibold text-[#231717]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6D5F5F]">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

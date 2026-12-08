import { ClipboardList, MessageSquare, PhoneCall, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Call or WhatsApp us and explain your pest problem.',
    icon: PhoneCall,
  },
  {
    step: '02',
    title: 'Understand Your Needs',
    description: 'Discuss your property type and pest concerns.',
    icon: MessageSquare,
  },
  {
    step: '03',
    title: 'Treatment Planning',
    description: 'Identify a suitable treatment approach for your requirements.',
    icon: ClipboardList,
  },
  {
    step: '04',
    title: 'Service & Guidance',
    description: 'Carry out the agreed treatment and share relevant precautions.',
    icon: ShieldCheck,
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="border-y border-[#EFE1E1] bg-[#FDF7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
            OUR PROCESS
          </p>
          <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
            Simple Steps. Better Pest Management.
          </h2>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="relative mt-14">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-[2px] bg-[#A10000]/25 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-[#A10000] bg-white text-[#A10000]">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <span className="font-serif-display text-4xl leading-none text-[#A10000]/35 tabular-nums">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="mt-6 flex-1 rounded-2xl border border-[#EFE1E1] bg-white p-6">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#A10000]">
                      STEP {item.step}
                    </p>
                    <h3 className="font-serif-display mt-2 text-2xl text-[#A10000]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6D5F5F] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

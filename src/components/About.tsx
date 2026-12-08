import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Technician Photograph with subtle framing */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 hidden h-32 w-32 rounded-2xl bg-[#FDF7F7] border border-[#EFE1E1] sm:block"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-20 w-20 rounded-xl bg-[#A10000]/12 sm:block"
            />

            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#EFE1E1] bg-[#FDF7F7]">
              <SafeImage
                src={IMAGES.aboutInspection}
                alt="Pest management technician inspecting wooden door framing inside a home in Bareilly"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5A0000]/90 via-[#A10000]/45 to-transparent p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#F5C542]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Serving Homes &amp; Businesses Across Bareilly, U.P.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial About Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A10000]">
              ABOUT BAREILLY PEST CONTROL
            </p>

            <h2 className="font-serif-display mt-3 text-4xl leading-[1.1] tracking-tight text-[#A10000] sm:text-5xl">
              Your Space Deserves to Be Pest-Free.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#231717]/85 sm:text-lg">
              Bareilly Pest Control provides pest management solutions for homes and
              commercial spaces in Bareilly. We focus on identifying pest problems and
              providing suitable treatment solutions for a cleaner and more comfortable
              environment.
            </p>

            <p className="font-hindi mt-5 rounded-xl border border-[#EFE1E1] bg-[#FDF7F7] p-5 text-base leading-relaxed text-[#7A0000] sm:text-[17px]">
              हमारा उद्देश्य आपके घर, ऑफिस और व्यावसायिक स्थानों को अनचाहे कीटों से सुरक्षित
              रखने के लिए बेहतर पेस्ट कंट्रोल सेवाएँ प्रदान करना है।
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#EFE1E1] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#6D5F5F]">Business Owner</p>
                <p className="mt-1 text-base font-semibold text-[#231717]">
                  {BUSINESS_INFO.owner}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6D5F5F]">Service Location</p>
                <p className="mt-1 text-base font-semibold text-[#231717]">
                  {BUSINESS_INFO.location}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A10000] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#7A0000] whitespace-nowrap shrink-0"
              >
                <span>Know More — Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#EFE1E1] bg-white px-5 py-3 text-sm font-semibold text-[#A10000] transition-colors hover:border-[#A10000] hover:bg-[#FDF7F7] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#A10000]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

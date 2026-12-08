import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  SERVICES_DATA,
  buildWhatsAppUrl,
} from '../data/siteContent';

interface ContactProps {
  preselectedService: string;
  prefilledMessage: string;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  propertyType: 'Home' | 'Office' | 'Commercial';
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.title),
  'General Pest Control Enquiry',
];

export function Contact({ preselectedService, prefilledMessage }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: preselectedService || SERVICE_OPTIONS[0],
    propertyType: 'Home',
    message: prefilledMessage || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({ ...prev, message: prefilledMessage }));
    }
  }, [prefilledMessage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please choose a pest control service.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanedMessage =
      form.message.trim() ||
      'I would like details on inspection, treatment options, and the 10% OFF offer.';

    const formattedWhatsAppText = [
      'Hello Bareilly Pest Control,',
      '',
      'I want to enquire about your pest control service.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Property Type: ${form.propertyType}`,
      `Message: ${cleanedMessage}`,
      '',
      'Please contact me.',
    ].join('\n');

    const url = buildWhatsAppUrl(formattedWhatsAppText);
    setSubmittedUrl(url);
    setSubmittedMessage(formattedWhatsAppText);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Bareilly Pest Control, I would like to enquire about your pest control services in Bareilly.'
  );

  return (
    <section id="contact" className="bg-[#A10000] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#F5C542]">
            CONTACT BAREILLY PEST CONTROL
          </p>
          <h2 className="font-serif-display mt-3 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Let&apos;s Make Your Space Pest-Free.
          </h2>
          <p className="font-hindi mt-3 text-xl font-medium text-[#F5C542] sm:text-2xl">
            अपने घर और ऑफिस को कीटों से सुरक्षित रखें।
          </p>
        </motion.div>

        {/* Three Large Direct Contact Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* CALL NOW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#7F0000] p-6 sm:p-7"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C542] text-[#5A0000]">
                <Phone className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#F5C542]">
                CALL NOW
              </p>
              <p className="font-serif-display mt-2 text-3xl text-white tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </p>
              <p className="mt-1.5 text-sm text-white/80">
                Speak directly with our team for quick guidance and scheduling.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#A10000] transition-colors hover:bg-[#F5C542] hover:text-[#5A0000]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </motion.div>

          {/* WHATSAPP */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#7F0000] p-6 sm:p-7"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#A10000]">
                <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#F5C542]">
                WHATSAPP
              </p>
              <p className="font-serif-display mt-2 text-3xl text-white">
                Direct WhatsApp Desk
              </p>
              <p className="mt-1.5 text-sm text-white/80">
                Connect directly with our team to share your pest issue or claim 10% OFF.
              </p>
            </div>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F5C542] px-5 py-2.5 text-sm font-bold text-[#5A0000] transition-colors hover:bg-[#f7cf5f]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </motion.div>

          {/* EMAIL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#7F0000] p-6 sm:p-7"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-[#F5C542]">
                <Mail className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#F5C542]">
                EMAIL
              </p>
              <p className="font-serif-display mt-2 break-all text-2xl text-white sm:text-[26px]">
                {BUSINESS_INFO.email}
              </p>
              <p className="mt-1.5 text-sm text-white/80">
                Send residential or commercial pest control requirements by email.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.emailHref}
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#A10000]"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>
          </motion.div>
        </div>

        {/* Business Details + WhatsApp Enquiry Form */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Verified Business Details */}
          <div className="rounded-2xl border border-white/15 bg-[#7A0000] p-7 sm:p-8 lg:col-span-5">
            <h3 className="font-serif-display text-3xl text-white">
              Business Information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Reach out directly to discuss your property type, pest concerns, and
              suitable treatment options in Bareilly.
            </p>

            <dl className="mt-7 space-y-5 border-t border-white/15 pt-6 text-sm">
              <div className="flex items-start gap-3.5">
                <User className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C542]" />
                <div>
                  <dt className="text-xs font-medium text-white/70">
                    Business Name &amp; Owner
                  </dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {BUSINESS_INFO.name}
                  </dd>
                  <dd className="text-white/85">Owner: {BUSINESS_INFO.owner}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C542]" />
                <div>
                  <dt className="text-xs font-medium text-white/70">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-white hover:text-[#F5C542] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C542]" />
                <div>
                  <dt className="text-xs font-medium text-white/70">Email Address</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="font-semibold text-white hover:text-[#F5C542]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C542]" />
                <div>
                  <dt className="text-xs font-medium text-white/70">Location</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {BUSINESS_INFO.location}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right: WhatsApp Enquiry Form */}
          <div className="rounded-2xl bg-white p-7 text-[#231717] shadow-2xl shadow-black/20 sm:p-9 lg:col-span-7">
            <h3 className="font-serif-display text-3xl text-[#A10000]">
              Send an Instant WhatsApp Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#6D5F5F]">
              Fill in your details below to send a formatted pest control enquiry
              directly to our WhatsApp number ({BUSINESS_INFO.phoneDisplay}).
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#231717]"
                  >
                    Customer Name <span className="text-[#A10000]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FDF7F7]/70 px-4 py-3 text-sm text-[#231717] placeholder:text-[#6D5F5F]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A10000] ${
                      errors.name ? 'border-[#A10000]' : 'border-[#EFE1E1]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#A10000]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-[#231717]"
                  >
                    Phone Number <span className="text-[#A10000]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 9876543210"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FDF7F7]/70 px-4 py-3 text-sm text-[#231717] placeholder:text-[#6D5F5F]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A10000] tabular-nums ${
                      errors.phone ? 'border-[#A10000]' : 'border-[#EFE1E1]'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#A10000]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Service Required */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#231717]"
                  >
                    Service Required <span className="text-[#A10000]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service)
                        setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className={`mt-1.5 w-full rounded-xl border bg-[#FDF7F7]/70 px-4 py-3 text-sm text-[#231717] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A10000] ${
                      errors.service ? 'border-[#A10000]' : 'border-[#EFE1E1]'
                    }`}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#A10000]">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Property Type */}
                <div>
                  <span className="block text-sm font-semibold text-[#231717]">
                    Property Type
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Property Type"
                    className="mt-1.5 grid grid-cols-3 gap-2"
                  >
                    {(['Home', 'Office', 'Commercial'] as const).map((type) => {
                      const active = form.propertyType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() =>
                            setForm((prev) => ({ ...prev, propertyType: type }))
                          }
                          className={`min-h-[46px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                            active
                              ? 'border-[#A10000] bg-[#A10000] text-white'
                              : 'border-[#EFE1E1] bg-[#FDF7F7]/70 text-[#231717] hover:border-[#A10000]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#231717]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Briefly describe your pest problem, area in Bareilly, or mention the 10% OFF offer..."
                  className="mt-1.5 w-full rounded-xl border border-[#EFE1E1] bg-[#FDF7F7]/70 px-4 py-3 text-sm text-[#231717] placeholder:text-[#6D5F5F]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A10000]"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.16 }}
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#A10000] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#7A0000] sm:text-base cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Enquiry on WhatsApp</span>
              </motion.button>
            </form>

            {/* Instant Confirmation & Direct WhatsApp Launch Fallback */}
            {submittedUrl && submittedMessage && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#A10000]/30 bg-[#FDF7F7] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A10000]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#A10000]">
                      Your WhatsApp enquiry is ready!
                    </p>
                    <p className="mt-1 text-xs text-[#6D5F5F]">
                      If WhatsApp did not open automatically, click the button below to
                      send your formatted message directly.
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#EFE1E1] bg-white p-3 font-sans text-xs leading-relaxed text-[#231717]/85">
                      {submittedMessage}
                    </pre>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#A10000] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7A0000]"
                    >
                      <span>Open in WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

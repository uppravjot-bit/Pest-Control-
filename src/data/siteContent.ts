import heroTechnicianImg from '../assets/images/hero_pest_technician_1796640726737.jpg';
import aboutInspectionImg from '../assets/images/about_inspection_specialist_1796640726825.jpg';
import antiTermiteImg from '../assets/images/service_anti_termite_1796640729419.jpg';
import mosquitoControlImg from '../assets/images/service_mosquito_fogging_1796640729483.jpg';
import rodentCommercialImg from '../assets/images/service_rodent_commercial_1796640728331.jpg';
import cleanHomeSafetyImg from '../assets/images/safety_clean_home_1796640730134.jpg';
import woodBorerImg from '../assets/images/service_wood_borer_1796642192754.jpg';
import sanitizationImg from '../assets/images/service_sanitization_1796642192611.jpg';
import bedBugsImg from '../assets/images/service_bed_bugs_1796642193618.jpg';
import birdNettingImg from '../assets/images/service_bird_netting_1796642194899.jpg';
import spiderCrawlingImg from '../assets/images/service_spider_crawling_1796642194053.jpg';
import flyManagementImg from '../assets/images/service_fly_management_1796642194025.jpg';

export const BUSINESS_INFO = {
  name: 'Bareilly Pest Control',
  owner: 'Sumit Kumar Agarwal',
  phoneDisplay: '09634696252',
  phoneHref: 'tel:09634696252',
  whatsappNumber: '919634696252',
  whatsappBaseUrl: 'https://wa.me/919634696252',
  email: 'blypestcontrol@gmail.com',
  emailHref: 'mailto:blypestcontrol@gmail.com',
  location: 'Bareilly, Uttar Pradesh, India',
  offerHeadline: '10% OFF',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return BUSINESS_INFO.whatsappBaseUrl;
  }
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const BRAND_LOGO =
  './assets/aistudio/WhatsApp_Image_2026-12-07_at_5.27.33_PM_07dc6960.jpeg';

export const IMAGES = {
  heroTechnician: heroTechnicianImg,
  aboutInspection: aboutInspectionImg,
  antiTermite: antiTermiteImg,
  mosquitoControl: mosquitoControlImg,
  rodentCommercial: rodentCommercialImg,
  cleanHomeSafety: cleanHomeSafetyImg,
  woodBorer: woodBorerImg,
  sanitization: sanitizationImg,
  bedBugs: bedBugsImg,
  birdNetting: birdNettingImg,
  spiderCrawling: spiderCrawlingImg,
  flyManagement: flyManagementImg,
} as const;

export type ServiceCategory =
  | 'Termite & Wood'
  | 'Insects & Crawlers'
  | 'Rodents & Birds'
  | 'Sanitization & General';

export const SERVICE_CATEGORIES = [
  'All Services',
  'Termite & Wood',
  'Insects & Crawlers',
  'Rodents & Birds',
  'Sanitization & General',
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  description: string;
  hindiText: string;
  details: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wood-borer',
    number: '01',
    title: 'Wood Borer / Powder Post Beetles',
    category: 'Termite & Wood',
    description:
      'Targeted wood-preservation treatment for furniture, wooden doors, plywood cabinets, and structural timber affected by powder post beetles and fine wood dust.',
    hindiText: 'लकड़ी के फर्नीचर, दरवाज़ों और प्लाईवुड को वुड बोरर (घुन) से बचाने के लिए विशेष ट्रीटमेंट।',
    details: [
      'Inspection of exit holes, sawdust trails, and vulnerable wooden furniture',
      'Precision syringe injection into affected wood pores and joints',
      'Surface preservative treatment and follow-up woodwork care guidance',
    ],
    image: IMAGES.woodBorer,
    imageAlt:
      'Pest control technician injecting wood borer treatment into wooden door frame and cabinet panels',
    imagePosition: 'object-center',
  },
  {
    id: 'spider-management',
    number: '02',
    title: 'Spider Management Services',
    category: 'Insects & Crawlers',
    description:
      'Thorough web removal and perimeter crack-and-crevice management across ceilings, balconies, corners, and exterior eaves of homes and offices.',
    hindiText: 'घर, बालकनी और ऑफिस के कोनों में मकड़ियों और जालों की समस्या से छुटकारा।',
    details: [
      'Treatment of high ceiling corners, cornices, window frames, and balconies',
      'Exterior perimeter barrier focusing on lighting and wall crevices',
      'Practical guidance to minimize insects that attract spiders indoors',
    ],
    image: IMAGES.spiderCrawling,
    imageAlt:
      'Technician using a telescopic extension wand to treat ceiling eaves and corners for spider management',
    imagePosition: 'object-center',
  },
  {
    id: 'sanitization-disinfection',
    number: '03',
    title: 'Sanitization / Disinfection Services',
    category: 'Sanitization & General',
    description:
      'Professional surface disinfection and ULV misting sanitization for homes, offices, clinics, shops, and shared commercial spaces in Bareilly.',
    hindiText: 'घर, ऑफिस, क्लिनिक और व्यावसायिक स्थानों के लिए स्वच्छ सैनिटाइज़ेशन व डिसइन्फेक्शन सेवाएँ।',
    details: [
      'Fine ULV misting covering high-touch surfaces, workstations, and common rooms',
      'Suitable for residential flats, offices, showrooms, and storage areas',
      'Clear pre-service preparation and ventilation instructions',
    ],
    image: IMAGES.sanitization,
    imageAlt:
      'Uniformed sanitization specialist operating a ULV disinfection fogger inside a modern office',
    imagePosition: 'object-center',
  },
  {
    id: 'rodent-management',
    number: '04',
    title: 'Rodent Management Services',
    category: 'Rodents & Birds',
    description:
      'Structured rodent management programs for commercial premises, warehouses, offices, and residences using strategic station placement and exclusion advice.',
    hindiText: 'गोदाम, ऑफिस, दुकान और घरों के लिए व्यवस्थित रोडेंट मैनेजमेंट सेवाएँ।',
    details: [
      'Perimeter and storage zone audit to locate burrows and entry pathways',
      'Placement of tamper-resistant stations along exterior and interior walls',
      'Ongoing monitoring plans and structural proofing recommendations',
    ],
    image: IMAGES.rodentCommercial,
    imageAlt:
      'Pest control specialist placing a tamper-resistant commercial rodent management station along a wall',
    imagePosition: 'object-center',
  },
  {
    id: 'rats-control',
    number: '05',
    title: 'Rats',
    category: 'Rodents & Birds',
    description:
      'Focused rat control solutions for kitchens, store rooms, false ceilings, and residential courtyards to curb damage to food stock, wiring, and interiors.',
    hindiText: 'किचन, स्टोर रूम और घर में चूहों की समस्या को नियंत्रित करने के लिए प्रभावी समाधान।',
    details: [
      'Identification of indoor rat runways, droppings, and hidden nesting spots',
      'Targeted trapping and household-conscious placement strategies',
      'Advice on sealing drain openings, gaps under doors, and food storage',
    ],
    image: IMAGES.aboutInspection,
    imageAlt:
      'Specialist inspecting floor joints and wooden door edges with a flashlight for rat entry points',
    imagePosition: 'object-top',
  },
  {
    id: 'mosquito-management',
    number: '06',
    title: 'Mosquito Management Services',
    category: 'Insects & Crawlers',
    description:
      'Mosquito management solutions for residential courtyards, gardens, apartments, and commercial campuses targeting shaded resting zones and perimeters.',
    hindiText: 'मच्छरों की समस्या को नियंत्रित करने के लिए आवासीय और व्यावसायिक सेवाएँ।',
    details: [
      'Outdoor foliage, lawn boundary, and damp shaded area misting',
      'Assessment of common water-holding and mosquito resting zones',
      'Scheduled seasonal service options for homes and societies',
    ],
    image: IMAGES.mosquitoControl,
    imageAlt:
      'Pest control technician operating a ULV mosquito misting sprayer along residential hedges',
    imagePosition: 'object-center',
  },
  {
    id: 'lizard-management',
    number: '07',
    title: 'Lizard Management Services',
    category: 'Insects & Crawlers',
    description:
      'Suitable pest management solutions for lizard problems across interior walls, utility rooms, balconies, and outdoor light zones.',
    hindiText: 'दीवारों, बालकनी और कमरों में छिपकलियों की समस्या से निपटने के लिए उपयुक्त सेवाएँ।',
    details: [
      'Targeted perimeter treatment around window frames, ventilators, and balconies',
      'Focus on entry gaps and areas around exterior and interior light fixtures',
      'Complementary advice to reduce small flying insects that attract lizards',
    ],
    image: IMAGES.heroTechnician,
    imageAlt:
      'Uniformed pest control technician performing targeted residential interior perimeter treatment',
    imagePosition: 'object-[68%_center]',
  },
  {
    id: 'general-pest-management',
    number: '08',
    title: 'General Pest Management Services',
    category: 'Sanitization & General',
    description:
      'Comprehensive routine pest care for houses, apartments, offices, and commercial properties to maintain a clean, comfortable indoor environment.',
    hindiText: 'घर, फ्लैट, ऑफिस और दुकान के लिए संपूर्ण जनरल पेस्ट मैनेजमेंट सेवाएँ।',
    details: [
      'Covers common household and workplace nuisance pests in a planned visit',
      'Kitchen, washroom, store room, balcony, and perimeter coverage',
      'Flexible single-visit or periodic maintenance options',
    ],
    image: IMAGES.cleanHomeSafety,
    imageAlt:
      'Spotless, sunlit modern home living room supported by routine general pest management',
    imagePosition: 'object-center',
  },
  {
    id: 'fly-management',
    number: '09',
    title: 'Fly Management',
    category: 'Insects & Crawlers',
    description:
      'Hygienic fly management solutions for kitchens, restaurants, food storage areas, offices, and residential spaces to reduce housefly nuisance.',
    hindiText: 'किचन, होटल, दुकान और घरों में मक्खियों की समस्या से बचाव के लिए विशेष प्रबंधन।',
    details: [
      'Identification of breeding sources near waste bins, drains, and entrances',
      'Guidance on fly-control stations, UV traps, and targeted perimeter treatments',
      'Sanitation and screening recommendations for kitchens and dining zones',
    ],
    image: IMAGES.flyManagement,
    imageAlt:
      'Pest control technician servicing a wall-mounted UV insect fly control trap in a clean commercial kitchen',
    imagePosition: 'object-center',
  },
  {
    id: 'crawling-pest-management',
    number: '10',
    title: 'Crawling Pest Management Services',
    category: 'Insects & Crawlers',
    description:
      'Targeted management for cockroaches, ants, silverfish, and other crawling insects across kitchen cabinets, drains, baseboards, and storage rooms.',
    hindiText: 'कॉकरोच, चींटियों और अन्य रेंगने वाले कीटों के लिए प्रभावी पेस्ट कंट्रोल।',
    details: [
      'Focused application along skirting boards, sink cabinets, and drain openings',
      'Crack-and-crevice and gel/spray treatment tailored to kitchens and pantries',
      'Clear pre- and post-treatment kitchen hygiene instructions',
    ],
    image: IMAGES.heroTechnician,
    imageAlt:
      'Technician applying targeted low-pressure spray along marble baseboards for crawling pest control',
    imagePosition: 'object-[18%_bottom]',
  },
  {
    id: 'bird-management',
    number: '11',
    title: 'Bird Management Services',
    category: 'Rodents & Birds',
    description:
      'Humane bird-deterrent solutions including balcony anti-bird netting and discreet spikes to protect ledges, AC units, and terraces from pigeon mess.',
    hindiText: 'बालकनी, छत और एसी यूनिट को कबूतरों व पक्षियों की गंदगी से बचाने के लिए बर्ड नेट व स्पाइक्स।',
    details: [
      'Neat anti-bird netting installation for residential balconies and shafts',
      'Ledge, parapet, and AC outdoor unit protection without harming birds',
      'Helps keep terraces, facades, and commercial signboards cleaner',
    ],
    image: IMAGES.birdNetting,
    imageAlt:
      'Uniformed technician installing discreet bird spikes and anti-bird netting along an apartment balcony ledge',
    imagePosition: 'object-center',
  },
  {
    id: 'bed-bugs-management',
    number: '12',
    title: 'Bed Bugs Management Service',
    category: 'Insects & Crawlers',
    description:
      'Detailed inspection and targeted treatment for mattresses, wooden bed frames, sofa seams, and bedroom crevices to help restore peaceful sleep.',
    hindiText: 'गद्दे, पलंग, सोफे और बेडरूम में खटमल की समस्या से राहत के लिए गहन ट्रीटमेंट।',
    details: [
      'Close inspection of mattress piping, headboards, bed joints, and furniture folds',
      'Targeted application across hiding crevices with clear preparation steps',
      'Follow-up guidance for linen washing and bedroom airing after treatment',
    ],
    image: IMAGES.bedBugs,
    imageAlt:
      'Pest control specialist inspecting and treating mattress seams and wooden bed frame corners',
    imagePosition: 'object-center',
  },
  {
    id: 'anti-termite-management',
    number: '13',
    title: 'Anti Termite Management Services',
    category: 'Termite & Wood',
    description:
      'Pre-construction and post-construction anti-termite management solutions to help protect building foundations, walls, flooring, and woodwork across Bareilly.',
    hindiText: 'दीमक से बचाव के लिए निर्माण से पहले और निर्माण के बाद संपूर्ण एंटी-टरमाइट मैनेजमेंट सेवाएँ।',
    details: [
      'Pre-construction soil and foundation barrier treatment during building stages',
      'Post-construction drill-inject-seal perimeter treatment for existing properties',
      'Thorough check of door frames, wardrobes, and moisture-prone wall junctions',
    ],
    image: IMAGES.antiTermite,
    imageAlt:
      'Technician applying pre-construction and post-construction anti-termite foundation barrier treatment',
    imagePosition: 'object-center',
    featured: true,
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  category:
    | 'Anti-Termite Treatment'
    | 'Mosquito Control'
    | 'Rat Control'
    | 'Residential Treatment'
    | 'Commercial Treatment'
    | 'Pest Inspection';
  caption: string;
  serviceFocus: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Anti-Termite Treatment',
  'Mosquito Control',
  'Rat Control',
  'Residential Treatment',
  'Commercial Treatment',
  'Pest Inspection',
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p-termite',
    title: 'Foundation Perimeter Anti-Termite Barrier',
    category: 'Anti-Termite Treatment',
    caption:
      'Representative method showing pressurized soil and foundation barrier application used during pre- and post-construction anti-termite treatments.',
    serviceFocus: 'Pre & Post Construction',
    image: IMAGES.antiTermite,
    alt: 'Technician applying liquid anti-termite barrier treatment around concrete building foundation',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'p-residential',
    title: 'Interior Baseboard & Perimeter Treatment',
    category: 'Residential Treatment',
    caption:
      'Representative residential application showing targeted low-pressure spraying along floor joints and marble skirtings with protective gear.',
    serviceFocus: 'Homes & Apartments',
    image: IMAGES.heroTechnician,
    alt: 'Pest control technician wearing safety glasses and gloves spraying along residential living room baseboard',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'p-mosquito',
    title: 'Outdoor Courtyard & Foliage Mosquito Misting',
    category: 'Mosquito Control',
    caption:
      'Representative outdoor misting treatment focusing on boundary hedges, garden foliage, and shaded exterior zones where mosquitoes rest.',
    serviceFocus: 'Residential & Commercial Exteriors',
    image: IMAGES.mosquitoControl,
    alt: 'Uniformed specialist performing outdoor mosquito misting along garden hedges',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'p-inspection',
    title: 'Structural Woodwork & Crevice Inspection',
    category: 'Pest Inspection',
    caption:
      'Representative inspection procedure examining wooden door frames, joints, and wall edges with focused lighting prior to planning a treatment.',
    serviceFocus: 'Pre-Service Assessment',
    image: IMAGES.aboutInspection,
    alt: 'Pest specialist inspecting wooden door framing with a flashlight and protective gloves',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'p-rodent',
    title: 'Tamper-Resistant Rodent Station Placement',
    category: 'Rat Control',
    caption:
      'Representative rodent management practice showing enclosed station placement along exterior walls and storage entry points.',
    serviceFocus: 'Homes, Shops & Godowns',
    image: IMAGES.rodentCommercial,
    alt: 'Technician placing a tamper-resistant rodent control station along a concrete commercial wall',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'p-commercial',
    title: 'Hygienic Interior & Commercial Maintenance',
    category: 'Commercial Treatment',
    caption:
      'Representative view of a well-ventilated, tidy indoor space supported by planned pest management and post-service housekeeping guidance.',
    serviceFocus: 'Offices, Showrooms & Living Spaces',
    image: IMAGES.cleanHomeSafety,
    alt: 'Clean, bright, well-ventilated indoor living and reception environment',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface TestimonialPlaceholder {
  id: string;
  label: string;
  propertyType: string;
  serviceType: string;
  quote: string;
  hindiNote: string;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 't-1',
    label: 'Placeholder Feedback — Residential Client Slot',
    propertyType: 'Homeowner · Bareilly',
    serviceType: 'Anti-Termite Treatment',
    quote:
      'Verified homeowner feedback for pre-construction and post-construction anti-termite treatments will be published here as clients share their experience with Bareilly Pest Control.',
    hindiNote: 'ग्राहकों की वास्तविक प्रतिक्रियाएँ प्राप्त होने पर यहाँ प्रकाशित की जाएँगी।',
  },
  {
    id: 't-2',
    label: 'Placeholder Feedback — Commercial Client Slot',
    propertyType: 'Office & Shop Owner · Bareilly',
    serviceType: 'Commercial Pest Control',
    quote:
      'Verified client experiences from offices, retail shops, and warehouses across Bareilly will be featured in this space once supplied directly by customers.',
    hindiNote: 'बरेली के ऑफिस और व्यावसायिक ग्राहकों के अनुभव जल्द ही यहाँ जोड़े जाएँगे।',
  },
  {
    id: 't-3',
    label: 'Placeholder Feedback — General Pest Control Slot',
    propertyType: 'Apartment Resident · Bareilly',
    serviceType: 'Mosquito, Rat & Lizard Control',
    quote:
      'Genuine reviews covering mosquito control, rat management, and residential pest care will appear here after customer confirmation. Contact our team directly to discuss service references.',
    hindiNote: 'सेवा से संबंधित जानकारी और फीडबैक के लिए आप सीधे हमसे संपर्क कर सकते हैं।',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What pest control services do you provide?',
    answer:
      'Bareilly Pest Control provides Anti-Termite Treatment (pre-construction and post-construction), Mosquito Control, Rat Control, Lizard Control, Residential Pest Control for homes and apartments, and Commercial Pest Control for offices, shops, and warehouses in Bareilly.',
  },
  {
    question: 'Do you provide anti-termite treatment?',
    answer:
      'Yes. We provide anti-termite treatment solutions for homes, buildings, and commercial spaces in Bareilly. Contact us on 09634696252 or via WhatsApp to discuss the affected areas and suitable treatment options.',
  },
  {
    question: 'Do you offer pre-construction and post-construction termite treatment?',
    answer:
      'Yes, we offer both pre-construction anti-termite treatment during building construction stages and post-construction termite management for existing residences and commercial properties.',
  },
  {
    question: 'Do you provide pest control for homes and commercial properties?',
    answer:
      'Yes. We serve residential properties including independent houses, flats, and apartments, as well as commercial properties such as offices, shops, godowns, and business premises across Bareilly.',
  },
  {
    question: 'How can I book a pest control service?',
    answer:
      'You can book or enquire directly by calling 09634696252, messaging us on WhatsApp, or submitting the enquiry form on this page. Share your pest concern and property type so our team can guide you on scheduling and next steps.',
  },
  {
    question: 'How much does pest control cost?',
    answer:
      'Service pricing depends on the type of pest problem, the size and layout of the property, and the treatment method required. Please call 09634696252 or send your property details on WhatsApp for a clear estimate.',
  },
  {
    question: 'Is pest control treatment safe for children and pets?',
    answer:
      'Household safety is an important part of treatment planning. Required precautions—such as keeping children and pets away from treated areas during application, following drying times, and ventilating rooms—vary by treatment and product label instructions. Please contact our team before booking so we can share exact precautions for your home.',
  },
  {
    question: 'How can I claim the 10% discount?',
    answer:
      'Simply mention the 10% OFF website offer when you call 09634696252 or click any "Claim Your 10% OFF" / WhatsApp enquiry button on this site. Our team will confirm offer applicability and details for your selected pest control service.',
  },
];

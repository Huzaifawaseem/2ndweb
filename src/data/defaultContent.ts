export interface SiteContent {
  contact: {
    name: string;
    tagline: string;
    phone: string;
    displayPhone: string;
    email: string;
    address: string;
    workingHours: string;
    whatsappUrl: string;
    facebookUrl?: string;
    instagramUrl?: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaText: string;
    secondaryCtaText: string;
    socialProofText: string;
    backgroundImage: string;
  };
  about: {
    kicker: string;
    title: string;
    description: string;
    image: string;
    badgeNumber: string;
    badgeTitle: string;
    badgeDesc: string;
    stats: Array<{ label: string; value: string }>;
  };
  whyChooseUs: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string }>;
  };
  services: Array<{
    id: string;
    title: string;
    slug: string;
    shortDesc: string;
    fullDesc: string;
    duration: string;
    type: string;
    focusArea: string;
    price: number;
    priceFormatted: string;
    image: string;
    category: 'relaxation' | 'therapeutic' | 'specialty' | 'couples';
    benefits: string[];
    whatToExpect: string;
  }>;
  therapists: Array<{
    id: string;
    name: string;
    age?: number;
    location?: string;
    role: string;
    specialty: string;
    experience: string;
    serviceMode?: string;
    available?: boolean;
    isTopRated?: boolean;
    isNew?: boolean;
    isSpecialDeal?: boolean;
    photo: string;
    photoThumb?: string;
    bio: string;
  }>;
  testimonials: {
    kicker: string;
    title: string;
    image: string;
    tagline: string;
    items: Array<{
      id: string;
      quote: string;
      author: string;
      location: string;
      verified: boolean;
    }>;
  };
  howItWorks: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };
  cta: {
    kicker: string;
    title: string;
    subtitle: string;
    buttonText: string;
    backgroundImage: string;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  "therapists": [
    {
      "available": true,
      "photo": "/images/fb_therapist_dania_khan.webp",
      "id": "dania",
      "name": "Dania Khan",
      "experience": "6+ Years",
      "age": 24,
      "bio": "Dania specializes in gentle Swedish and holistic stress-relief therapies. Her calming presence and mindful touch help guests achieve absolute peace of mind.",
      "isTopRated": true,
      "isSpecialDeal": true,
      "serviceMode": "Incall / Out",
      "role": "Lead VIP Therapist & Spa Specialist",
      "isNew": false,
      "specialty": "Swedish & Full Body Massage",
      "location": "DHA Phase 6, Karachi"
    },
    {
      "available": true,
      "isSpecialDeal": true,
      "bio": "Anam combines targeted pressure techniques with soothing aromatherapy to dissolve stubborn knots, tension headaches, and everyday fatigue.",
      "name": "Anam Fatima",
      "isNew": false,
      "age": 22,
      "id": "anam",
      "serviceMode": "Incall / Out",
      "photo": "/images/fb_therapist_anam_fatima.webp",
      "specialty": "Deep Tissue & Chronic Tension",
      "experience": "5+ Years",
      "location": "Clifton Block 4, Karachi",
      "role": "Warm Herbal Oil & Swedish Specialist",
      "isTopRated": true
    },
    {
      "photo": "/images/fb_therapist_ayesha_khan.webp",
      "name": "Ayesha Khan",
      "age": 25,
      "specialty": "Thai & Hot Stone Therapy",
      "location": "PECHS / Shahrah-e-Faisal, Karachi",
      "isSpecialDeal": true,
      "bio": "Certified in traditional Thai stretching and thermal basalt stone therapy, Ayesha excels in restoring bodily flexibility and natural posture.",
      "available": true,
      "id": "ayesha",
      "experience": "7+ Years",
      "role": "Elite Outcall & Hotel Therapy Specialist",
      "isNew": false,
      "isTopRated": true,
      "serviceMode": "Outcall"
    },
    {
      "bio": "Fatima is passionate about holistic body wellness, combining gentle lymphatic strokes with nourishing organic botanicals.",
      "photo": "/images/fb_therapist_fatima_rehan.webp",
      "age": 23,
      "specialty": "Full Body Rejuvenation",
      "role": "VIP Specialist & Deep Tissue Expert",
      "available": true,
      "location": "DHA Phase 5, Karachi",
      "experience": "5+ Years",
      "serviceMode": "Incall / Out",
      "id": "fatima",
      "isSpecialDeal": true,
      "isTopRated": false,
      "isNew": true,
      "name": "Fatima Rehan"
    },
    {
      "available": true,
      "photo": "/images/fb_therapist_ifra_saim.webp",
      "name": "Ifra Saim",
      "location": "DHA Phase 8, Karachi",
      "isSpecialDeal": true,
      "bio": "Ifra focuses on meridian balance and muscle recovery, providing guests with focused pressure tailored to individual comfort levels.",
      "serviceMode": "Incall / Out",
      "age": 21,
      "isTopRated": false,
      "specialty": "Chinese & Acupressure Care",
      "role": "Aromatherapy & Relaxing Touch Specialist",
      "id": "ifra",
      "experience": "4+ Years",
      "isNew": true
    },
    {
      "serviceMode": "Incall / Out",
      "isTopRated": true,
      "isSpecialDeal": true,
      "available": true,
      "location": "Bahria Town / DHA, Karachi",
      "experience": "6+ Years",
      "name": "Saira Khan",
      "isNew": true,
      "specialty": "Couples & Swedish Massage",
      "age": 23,
      "id": "saira",
      "photo": "/images/fb_therapist_saira_khan.webp",
      "bio": "With an intuitive approach to client comfort, Saira creates customized, peaceful sessions that leave every guest refreshed.",
      "role": "Luxury Incall & Aromatherapy Oil Specialist"
    },
    {
      "specialty": "Swedish & Relaxation ",
      "id": "therapist-1797077905853",
      "name": "Laila",
      "age": 22,
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "isSpecialDeal": true,
      "photo": "/images/fb_therapist_laila.webp",
      "isNew": true,
      "serviceMode": "Incall / Out",
      "isTopRated": true,
      "available": true,
      "location": "DHA Phase 5, Karachi",
      "experience": "1+ Years",
      "role": "VIP Therapist & Spa Specialist"
    },
    {
      "serviceMode": "Incall / Out",
      "isNew": false,
      "role": "VIP Therapist & Spa Specialist",
      "id": "therapist-1797077989625",
      "isSpecialDeal": true,
      "available": true,
      "location": "DHA Phase 5, Karachi",
      "name": "Ishal",
      "specialty": "Swedish & Relaxation",
      "age": 24,
      "experience": "4+ Years",
      "photo": "/images/fb_therapist_ishal.webp",
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "isTopRated": true
    },
    {
      "specialty": "Swedish & Relaxation",
      "isTopRated": true,
      "location": "DHA Phase 5, Karachi",
      "experience": "8+ Years",
      "photo": "/images/fb_therapist_maria.webp",
      "isSpecialDeal": true,
      "role": "VIP Therapist & Spa Specialist",
      "serviceMode": "Incall / Out",
      "id": "therapist-1797077990820",
      "name": "Maria",
      "age": 25,
      "available": true,
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "isNew": true
    },
    {
      "serviceMode": "Incall / Out",
      "name": "Shaheen",
      "isNew": true,
      "specialty": "Swedish & Relaxation",
      "photo": "/images/fb_therapist_shaheen.webp",
      "isSpecialDeal": true,
      "experience": "4+ Years",
      "role": "VIP Therapist & Spa Specialist",
      "available": true,
      "isTopRated": true,
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "location": "DHA Phase 5, Karachi",
      "id": "therapist-1797078576969",
      "age": 21
    },
    {
      "location": "DHA Phase 5, Karachi",
      "specialty": "Swedish & Relaxation",
      "isTopRated": true,
      "experience": "6+ Years",
      "name": "Rubina",
      "isNew": false,
      "age": 22,
      "id": "therapist-1797078759354",
      "photo": "/images/fb_service_swedish.webp",
      "serviceMode": "Incall / Out",
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "role": "VIP Therapist & Spa Specialist",
      "isSpecialDeal": true,
      "available": true
    },
    {
      "experience": "3+ Years",
      "id": "therapist-1797078761595",
      "isTopRated": true,
      "photo": "/images/fb_service_chinese.webp",
      "age": 20,
      "available": true,
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "location": "DHA Phase 5, Karachi",
      "role": "VIP Therapist & Spa Specialist",
      "isSpecialDeal": true,
      "specialty": "Swedish & Relaxation",
      "serviceMode": "Incall / Out",
      "name": "Sara Khan",
      "isNew": true
    },
    {
      "isNew": false,
      "role": "VIP Therapist & Spa Specialist",
      "isSpecialDeal": true,
      "serviceMode": "Incall / Out",
      "available": true,
      "isTopRated": true,
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "location": "DHA Phase 5, Karachi",
      "specialty": "Swedish & Relaxation",
      "age": 25,
      "experience": "7+ Years",
      "photo": "/images/fb_service_hot_stone.webp",
      "id": "therapist-1797079081591",
      "name": "Maira"
    },
    {
      "specialty": "Swedish & Relaxation",
      "isNew": false,
      "id": "therapist-1797079082456",
      "role": "VIP Therapist & Spa Specialist",
      "serviceMode": "Incall / Out",
      "isSpecialDeal": true,
      "location": "DHA Phase 5, Karachi",
      "name": "Nadia",
      "experience": "5+ Years",
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "age": 26,
      "photo": "/images/fb_service_deep_tissue.webp",
      "available": true,
      "isTopRated": true
    },
    {
      "role": "VIP Therapist & Spa Specialist",
      "age": 24,
      "location": "DHA Phase 5, Karachi",
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "photo": "/images/fb_service_full_body.webp",
      "available": true,
      "isNew": false,
      "id": "therapist-1797079217172",
      "isSpecialDeal": true,
      "name": "Rimsha",
      "serviceMode": "Incall / Out",
      "specialty": "Swedish & Relaxation",
      "experience": "5+ Years",
      "isTopRated": true
    },
    {
      "available": true,
      "role": "VIP Therapist & Spa Specialist",
      "age": 23,
      "id": "therapist-1797079219129",
      "bio": "Dedicated massage specialist trained in holistic relaxation therapies.",
      "location": "DHA Phase 5, Karachi",
      "photo": "/images/fb_service_couples.webp",
      "experience": "3+ Years",
      "isTopRated": true,
      "isNew": false,
      "name": "Dolly",
      "specialty": "Swedish & Relaxation",
      "isSpecialDeal": true,
      "serviceMode": "Incall / Out"
    }
  ],
  "contact": {
    "whatsappUrl": "https://wa.me/923193941557",
    "name": "Royal Arena Massage Center",
    "displayPhone": "0319 3941557",
    "tagline": "Luxury Massage & Holistic Wellness Sanctuary in DHA Karachi",
    "workingHours": "Monday – Sunday: Open 24 Hours",
    "instagramUrl": "https://instagram.com",
    "email": "royalmassagespakarachi@gmail.com",
    "address": "DHA Badar Commercial, Phase 5, Karachi, Pakistan",
    "facebookUrl": "https://facebook.com",
    "phone": "+92 319 3941557"
  },
  "testimonials": {
    "kicker": "TESTIMONIAL",
    "image": "/images/testimonial_clients.webp",
    "title": "What Our Guests Say About Royal Arena Massage Center",
    "items": [
      {
        "author": "Ayesha K.",
        "id": "1",
        "verified": true,
        "location": "DHA Karachi",
        "quote": "The atmosphere was peaceful and comfortable, and the massage was exactly what I needed after a busy week. The therapist was professional and attentive throughout the session."
      },
      {
        "id": "2",
        "location": "Clifton, Karachi",
        "quote": "I really enjoyed the professional service and relaxing environment. The therapist understood my comfort preferences and provided a pleasant massage experience.",
        "verified": true,
        "author": "Sara M."
      },
      {
        "location": "DHA Phase 5",
        "id": "3",
        "verified": true,
        "quote": "We booked the Couples Massage for our anniversary. The suite was immaculately clean, fragrant, and tranquil. Both therapists were exceptional.",
        "author": "Bilal & Zara"
      }
    ],
    "tagline": "A Comfortable Choice for Massage & Wellness in DHA Karachi"
  },
  "hero": {
    "backgroundImage": "/images/hero_spa_back.webp",
    "secondaryCtaText": "View Our Services",
    "ctaText": "Book Your Massage",
    "subtitle": "Experience professional massage therapy in a calm and comfortable environment at Royal Arena Massage Center, DHA Karachi. Relax your body, ease everyday tension, and enjoy personalized care from our experienced team.",
    "socialProofText": "Trusted by Clients for a Relaxing Wellness Experience",
    "title": "Relax, Refresh & Reconnect in Karachi",
    "kicker": "DHA Phase 5 · Karachi"
  },
  "howItWorks": {
    "title": "Your Journey to Relaxation",
    "steps": [
      {
        "number": "01",
        "description": "Explore our massage services and select the treatment that best suits your relaxation and wellness needs.",
        "title": "Choose Your Massage"
      },
      {
        "title": "Book Your Appointment",
        "number": "02",
        "description": "Contact Royal Arena Massage Center to choose a convenient appointment time and plan your visit."
      },
      {
        "title": "Enjoy Your Treatment",
        "description": "Arrive at our DHA Karachi location and enjoy your selected massage in a clean, and comfortable environment.",
        "number": "03"
      },
      {
        "description": "Take time to relax and leave feeling refreshed after your professional massage experience.",
        "number": "04",
        "title": "Leave Feeling Refreshed"
      }
    ],
    "subtitle": "Booking your massage at Royal Arena Massage Center is simple. Choose your preferred treatment, schedule your visit, and enjoy a professional and comfortable wellness experience in DHA Karachi.",
    "kicker": "HOW IT WORKS"
  },
  "cta": {
    "buttonText": "Book Your Massage",
    "kicker": "GET STARTED",
    "title": "Relax Your Body & Refresh Your Mind",
    "backgroundImage": "/images/spa_room.webp",
    "subtitle": "Take a break from everyday stress and enjoy professional massage care at Royal Arena Massage Center in DHA Karachi. Choose your preferred treatment and experience a calm, comfortable environment designed for relaxation and wellness."
  },
  "services": [
    {
      "priceFormatted": "PKR 7,000",
      "fullDesc": "Our Full Body Massage delivers total head-to-toe relaxation through gentle, rhythmic pressure and soothing aromatic botanical oils. Ideal for relieving chronic fatigue and restoring mind-body equilibrium.",
      "slug": "full-body-massage",
      "benefits": [
        "Alleviates overall body stiffness and daily stress",
        "Boosts lymphatic circulation and energy flow",
        "Promotes deeper, uninterrupted sleep patterns",
        "Comfortable private treatment suite with warm lighting",
        "Customized pressure levels matched to your preference",
        "Leaves you feeling completely renewed and invigorated"
      ],
      "id": "full-body",
      "type": "Full Body Massage",
      "focusArea": "Full-body",
      "shortDesc": "A relaxing full body massage designed to ease everyday tension, support circulation, and leave you feeling refreshed and comfortable.",
      "price": 7000,
      "whatToExpect": "Your session begins with a brief consultation about your comfort preferences and pressure levels. You will relax on a plush, heated massage table draped in fresh linens, as our licensed therapist applies warmed organic oils to ease every muscle from neck to toe.",
      "duration": "60 – 90 min",
      "title": "Full Body Massage",
      "image": "/images/fb_service_full_body.webp",
      "category": "relaxation"
    },
    {
      "focusArea": "Full Body",
      "whatToExpect": "Experience a peaceful European wellness journey. Your therapist utilizes light to medium rhythmic strokes to loosen tight muscles, accompanied by calming ambient sounds and gentle aroma scents.",
      "price": 7000,
      "title": "Swedish Massage",
      "image": "/images/fb_service_swedish.webp",
      "shortDesc": "Enjoy gentle Swedish massage techniques that promote relaxation, reduce everyday muscle tension, and create a calm wellness experience.",
      "fullDesc": "A classic European treatment utilizing long gliding strokes, gentle kneading, and rhythmic friction to melt away superficial muscle tension and improve blood circulation.",
      "type": "Swedish Massage",
      "duration": "45 – 60 min",
      "category": "relaxation",
      "slug": "swedish-massage",
      "benefits": [
        "Gentle pressure ideal for first-time spa guests",
        "Increases oxygen flow and reduces physical fatigue",
        "Relieves stress in shoulders, neck, and lower back",
        "Nourishing essential oils for smooth skin hydration",
        "Calm ambient music and therapeutic aromas",
        "Safe, tranquil, and private DHA sanctuary"
      ],
      "priceFormatted": "PKR 7,000",
      "id": "swedish"
    },
    {
      "title": "Deep Tissue Massage",
      "image": "/images/fb_service_deep_tissue.webp",
      "price": 7000,
      "id": "deep-tissue",
      "benefits": [
        "Releases deep-seated knots and fibrous adhesions",
        "Restores range of motion and postural alignment",
        "Alleviates chronic backache and stiff neck issues",
        "Attentive therapist communication to ensure comfort",
        "Targets high-stress tension hotspots",
        "Long-lasting pain relief and muscular rejuvenation"
      ],
      "category": "therapeutic",
      "slug": "deep-tissue-massage",
      "duration": "60 – 90 min",
      "type": "Deep Tissue Massage",
      "fullDesc": "A therapeutic technique targeting the inner layers of connective tissue and muscles. Highly recommended for chronic tightness, postural imbalances, and active individuals.",
      "whatToExpect": "Our therapist uses slower strokes and direct, sustained deep pressure across the grain of muscles to break down adhesions. The therapist constantly confirms your comfort level to ensure optimal therapy.",
      "priceFormatted": "PKR 7,000",
      "focusArea": "Muscles & Back",
      "shortDesc": "Target deeper muscle tension with focused massage techniques designed to ease stiffness, improve comfort, and support muscle relaxation."
    },
    {
      "type": "Thai Massage",
      "category": "therapeutic",
      "duration": "60 – 90 min",
      "slug": "thai-massage",
      "whatToExpect": "Conducted on a traditional padded floor mat or therapy table. The therapist guides your body through restorative yoga-like stretches while applying rhythmic palm and thumb pressure along energy pathways.",
      "id": "thai",
      "benefits": [
        "Dramatically enhances joint flexibility and mobility",
        "Relieves spinal tension through assisted stretching",
        "Re-energizes the nervous system and circulation",
        "No oil applied — loose comfortable attire provided",
        "Authentic pressure-point technique by skilled experts",
        "Leaves you feeling open, tall, and refreshed"
      ],
      "shortDesc": "Experience traditional Thai massage techniques combining stretching and pressure-based movements to promote flexibility, relaxation, and body comfort.",
      "price": 7000,
      "priceFormatted": "PKR 7,000",
      "fullDesc": "An ancient healing therapy blending gentle assisted yoga stretching with targeted acupressure along energy meridians to unblock tension and improve overall physical vitality.",
      "title": "Thai Massage",
      "image": "/images/fb_service_thai.webp",
      "focusArea": "Full Body"
    },
    {
      "slug": "hot-stone-massage",
      "duration": "60 min",
      "type": "Hot Stone Massage",
      "priceFormatted": "PKR 6,000",
      "category": "specialty",
      "benefits": [
        "Deep penetrating warmth softens rigid muscle knots",
        "Significantly reduces anxiety and calms mind chatter",
        "Promotes blood vessel dilation and healthy detox",
        "Smooth volcanic basalt stones retain soothing heat",
        "Combines hot stone placement with manual strokes",
        "Luxurious, deeply comforting sensory experience"
      ],
      "price": 6000,
      "whatToExpect": "Warm basalt stones are placed strategically along your spine, hands, and legs while the therapist holds additional smooth heated stones to stroke and knead tense muscle groups.",
      "title": "Hot Stone Massage",
      "image": "/images/fb_service_hot_stone.webp",
      "shortDesc": "Relax with the soothing warmth of hot stones combined with professional massage techniques to help release muscle tension and promote deep relaxation.",
      "id": "hot-stone",
      "focusArea": "Back & Muscles",
      "fullDesc": "Smooth volcanic basalt stones are heated in natural mineral water and placed along energy points on your body, combining heat therapy with restorative massage strokes."
    },
    {
      "priceFormatted": "PKR 14,000",
      "price": 14000,
      "fullDesc": "Enjoy a relaxing couples massage experience at Royal Arena Massage Center in DHA Karachi. Share a peaceful wellness session together in a comfortable and professional environment designed for relaxation and quality time.",
      "id": "couples",
      "title": "Couples Massage",
      "image": "/images/fb_service_couples.webp",
      "whatToExpect": "Your couples massage begins in a comfortable treatment environment where both guests can discuss their preferred pressure and comfort preferences. Two professional therapists provide the selected massage treatment in a calm and coordinated setting, allowing both guests to relax and enjoy the experience together.",
      "type": "Couples Massage",
      "duration": "60 – 90 min",
      "shortDesc": "Share a relaxing wellness experience with a couples massage designed to help two guests unwind together in a comfortable and peaceful setting.",
      "category": "couples",
      "slug": "couples-massage",
      "focusArea": "Full Body",
      "benefits": [
        "Relax Together",
        "Shared Wellness Experience",
        "Professional Massage Care",
        "Comfortable Environment",
        "Personalized Comfort",
        "Refreshing Experience"
      ]
    },
    {
      "priceFormatted": "PKR 7,000",
      "title": "Chinese Massage",
      "image": "/images/fb_service_chinese.webp",
      "id": "chinese",
      "price": 7000,
      "benefits": [
        "Harmonizes internal energy and relieves fatigue",
        "Stimulates key meridian points for immune balance",
        "Eases joint tightness and muscular cramps",
        "Balances circulation throughout the body",
        "Professional technique tailored to individual needs",
        "A deeply grounding and therapeutic session"
      ],
      "category": "therapeutic",
      "duration": "60 min",
      "fullDesc": "Rooted in centuries-old Traditional Chinese Medicine principles, this therapy focuses on balancing qi (vital energy) through rhythmic rolling, pressing, and acupressure along meridian pathways.",
      "focusArea": "Full Body",
      "slug": "chinese-massage",
      "shortDesc": "Experience traditional Chinese massage techniques designed to ease muscle tension, promote relaxation, and support overall physical comfort.",
      "whatToExpect": "The practitioner applies targeted pressure using rhythmic palm presses, finger kneading, and joint mobilization techniques to open blocked energy channels and restore bodily harmony.",
      "type": "Chinese Massage"
    }
  ],
  "about": {
    "description": "At Royal Arena Massage Center, we provide a calm and comfortable environment where you can relax, release everyday tension, and enjoy professional massage care. Located in DHA Karachi, our experienced therapists offer personalized treatments designed to support relaxation, comfort, and overall well-being.",
    "image": "/images/service_about.webp",
    "title": "Professional Massage & Wellness Care in DHA Karachi",
    "stats": [
      {
        "value": "100%",
        "label": "Private & Discreet"
      },
      {
        "label": "Female Therapists",
        "value": "Certified"
      },
      {
        "label": "Prime Location",
        "value": "DHA Phase 5"
      }
    ],
    "badgeNumber": "7+",
    "badgeDesc": "Choose from a range of professional massage treatments, including body, Thai, deep tissue, hot stone, couples and four-hands massage.",
    "badgeTitle": "Massage Services",
    "kicker": "ABOUT US"
  },
  "whyChooseUs": {
    "title": "Why Choose Royal Arena Massage Center Karachi",
    "items": [
      {
        "description": "Choose a massage experience tailored to your comfort, relaxation needs, and wellness goals.",
        "title": "Personalized Treatments"
      },
      {
        "description": "Take a break from everyday stress and enjoy a peaceful environment designed for relaxation.",
        "title": "Relaxing Experience"
      },
      {
        "description": "Receive attentive care from experienced therapists using professional massage techniques.",
        "title": "Professional Therapists"
      },
      {
        "title": "Quality Massage Care",
        "description": "From body and Thai massage to deep tissue and hot stone treatments, enjoy professional care in DHA Karachi."
      }
    ],
    "subtitle": "Enjoy professional massage care in a calm and comfortable environment at Royal Arena Massage Center, DHA Karachi. Our treatments are designed to help you relax, ease muscle tension, and enjoy a refreshing wellness experience.",
    "kicker": "WHY CHOOSE US"
  },
  "faq": {
    "title": "Frequently Asked Questions",
    "items": [
      {
        "id": "faq-1",
        "answer": "Yes, absolutely. Our experienced therapists will guide you through the process, discuss your comfort preferences, and tailor the pressure to ensure you have a comfortable and relaxing first session.",
        "question": "Is massage suitable for first-time guests?"
      },
      {
        "question": "Can I choose my preferred massage service?",
        "answer": "Yes. You can choose from our available massage services according to your preferred treatment and relaxation needs, including Full Body, Swedish, Deep Tissue, Thai, Hot Stone, and Couples Massage.",
        "id": "faq-2"
      },
      {
        "id": "faq-3",
        "answer": "Session duration depends on the selected massage service. Available treatment durations typically range from 45 to 90 minutes. Please confirm the exact duration when booking your appointment.",
        "question": "How long does each massage session take?"
      },
      {
        "id": "faq-4",
        "answer": "Yes. Royal Arena Massage Center offers couples massage for guests who want to enjoy a relaxing massage experience together in a dedicated private, tranquil suite with two therapists.",
        "question": "Do you offer couples massage?"
      },
      {
        "question": "What should I prepare before my massage?",
        "id": "faq-5",
        "answer": "Arrive a few minutes before your appointment, wear comfortable clothing, and inform your therapist about any specific comfort preferences or focal areas before the session begins."
      },
      {
        "answer": "Royal Arena Massage Center is located in DHA Badar Commercial, Phase 5, Karachi, Pakistan. It is an easily accessible, discreet, and tranquil location.",
        "question": "Where is Royal Arena Massage Center located?",
        "id": "faq-6"
      },
      {
        "question": "How can I book a massage appointment?",
        "answer": "You can contact Royal Arena Massage Center directly by phone or WhatsApp at +92 319 3941557 to discuss your preferred service and appointment time, or use our website appointment booking form.",
        "id": "faq-7"
      },
      {
        "answer": "Our massage services include Full Body Massage, Swedish Massage, Deep Tissue Massage, Thai Massage, Hot Stone Massage, Couples Massage, and Chinese Massage.",
        "question": "What massage services do you offer?",
        "id": "faq-8"
      }
    ],
    "subtitle": "Find answers to common questions about our massage services, appointments, treatments, and visiting Royal Arena Massage Center in DHA Karachi.",
    "kicker": "FAQ"
  }
};

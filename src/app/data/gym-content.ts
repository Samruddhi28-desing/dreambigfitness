export interface NavLinkItem {
  label: string;
  href: string;
}

export interface WhyChooseItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  goalValue: string;
}

export interface MembershipPlan {
  duration: string;
  originalPrice: number;
  newPrice: number;
  discount: string;
  isPopular?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'floor' | 'classes' | 'community';
  spanClass: string;
}

export const BUSINESS_INFO = {
  name: 'DreamBig Fitness ',
  shortTagline: 'Your strength. Your journey. Your transformation.',
  addressLine1: '3rd Floor, Mayuri Residency,',
  addressLine2: 'Ramnagar, Sanaswadi,',
  addressLine3: 'Maharashtra 412208',
  fullAddress: '3rd Floor, Mayuri Residency, Ramnagar, Sanaswadi, Maharashtra 412208',
  locationShort: 'Sanaswadi, Maharashtra',
  phones: [
    { display: '+91 9130979799', href: 'tel:+919130979799', wa: '919130979799' },
    { display: '+91 9112129181', href: 'tel:+919112129181', wa: '919112129181' },
  ],
  email: 'Dreambigfitness2022@gmail.com',
  emailHref: 'mailto:Dreambigfitness2022@gmail.com',
  hours: {
    morningLabel: 'Morning',
    morningTime: '5:00 AM – 10:00 AM',
    eveningLabel: 'Evening',
    eveningTime: '4:30 PM – 9:00 PM',
  },
  whatsappUrl:
    'https://wa.me/919130979799?text=Hello%20DreamBig%20Fitness%2C%20I%20would%20like%20to%20enquire%20about%20membership%20plans.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=DreamBig+Fitness+3rd+Floor+Mayuri+Residency+Ramnagar+Sanaswadi+Maharashtra+412208',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Mayuri%20Residency%20Ramnagar%20Sanaswadi%20Maharashtra%20412208&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleReviewsUrl:
    'https://www.google.com/search?q=DreamBig+Fitness+Sanaswadi+Maharashtra+reviews',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Why DreamBig', href: '#why-dreambig' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_MEDIA = {
  image: '/assets/aistudio/machin_3_6b5ab4fd.PNG',
  alt: 'DreamBig Fitness main gym floor in Sanaswadi with strength machines, spin bikes, rowing machine, and members training',
};

export const ABOUT_MEDIA = {
  primaryImage: '/assets/aistudio/office_eda78155.PNG',
  primaryAlt: 'DreamBig Fitness samruddhi entrance featuring DB Fitness branding, Zumba Section door, and community trek posters',
  secondaryImage: '/assets/aistudio/gym_outside_b11e6f42.PNG',
  secondaryAlt: 'Mayuri Residency building exterior in Ramnagar, Sanaswadi showing DreamBig Fitness on the 3rd floor',
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'clean-space',
    icon: 'verified',
    title: 'Clean & Well-Maintained Space',
    description:
      'Sanitized training zones, numbered member lockers, organized bag storage, and clear floor rules keep every session comfortable.',
    image: '/assets/aistudio/gym_2_dcd12681.PNG',
    imageAlt: 'Numbered member lockers and clean changing area at DreamBig Fitness',
  },
  {
    id: 'equipment',
    icon: 'fitness_center',
    title: 'Cardio & Strength Equipment',
    description:
      'Selectorized strength machines, treadmills, spin cycles, and rowing machines arranged across an open, ventilated floor.',
    image: '/assets/aistudio/machine_2_34e04853.PNG',
    imageAlt: 'Assisted pull-up and chest press strength machines at DreamBig Fitness',
  },
  {
    id: 'staff',
    icon: 'groups',
    title: 'Helpful & Friendly Staff',
    description:
      'A dedicated coaching and floor team available across morning and evening batches to guide form, posture, and workout routines.',
    image: '/assets/aistudio/team_4600d156.PNG',
    imageAlt: 'DreamBig Fitness coaching and floor staff team standing together inside the gym',
  },
  {
    id: 'environment',
    icon: 'bolt',
    title: 'Fitness-Focused Community',
    description:
      'Consistent training energy reinforced by member recognition events, health awareness workshops, and outdoor group treks.',
    image: '/assets/aistudio/campion_ea865cc6.PNG',
    imageAlt: 'DreamBig Fitness World Mens Day 2026 competition winners with trophies',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    title: 'Strength & Weight Training',
    category: 'Resistance & Muscle',
    description:
      'Build lean muscle and everyday strength with commercial selectorized machines, free weights, and structured progressive training.',
    image: '/assets/aistudio/machine_1_0b13902b.PNG',
    imageAlt: 'Strength training machine and mirrored floor at DreamBig Fitness',
    goalValue: 'Strength & Muscle Gain',
  },
  {
    id: 'cardio-conditioning',
    title: 'Cardio & Conditioning',
    category: 'Stamina & Weight Loss',
    description:
      'Dedicated cardio row featuring Viva Fitness treadmills, spin bikes, and rowing ergometers designed for endurance and fat loss.',
    image: '/assets/aistudio/workout_ffcc0873.PNG',
    imageAlt: 'Members training on treadmills and spin cycles along the cardio wall',
    goalValue: 'Weight Loss & Cardio',
  },
  {
    id: 'zumba-section',
    title: 'Zumba Sessions',
    category: 'Group Dance Fitness',
    description:
      'High-energy group workouts inside our dedicated Zumba studio with cushioned wooden flooring and dynamic studio lighting.',
    image: '/assets/aistudio/zumba_3de28796.PNG',
    imageAlt: 'Group Zumba fitness session inside the DreamBig Fitness Zumba section',
    goalValue: 'Zumba & Group Fitness',
  },
  {
    id: 'yoga-mobility',
    title: 'Yoga & Mobility',
    category: 'Flexibility & Balance',
    description:
      'Guided group yoga sessions focused on posture alignment, controlled breathing, core stability, and active recovery.',
    image: '/assets/aistudio/IMG_1072_fca2f256.PNG',
    imageAlt: 'Guided outdoor group yoga session organized by DreamBig Fitness',
    goalValue: 'Yoga & Flexibility',
  },
  {
    id: 'body-composition',
    title: 'Body Composition Checkups',
    category: 'Progress Tracking',
    description:
      'Measure and monitor your body metrics on our on-site body composition analyzer alongside practical nutrition support.',
    image: '/assets/aistudio/IMG_1092_648481ff.PNG',
    imageAlt: 'Member using the body composition analysis machine at DreamBig Fitness',
    goalValue: 'General Fitness & Assessment',
  },
  {
    id: 'guided-training',
    title: 'Guided Floor & Community Treks',
    category: 'Coaching & Events',
    description:
      'Train with supportive floor coaches and join DreamBig community workshops and Sahyadri group treks throughout the year.',
    image: '/assets/aistudio/IMG_1062_625bb376.PNG',
    imageAlt: 'DreamBig Fitness members and coaches on an outdoor hill trek',
    goalValue: 'Personal / Guided Training',
  },
];

export const EXPERIENCE_MEDIA = {
  mainImage: '/assets/aistudio/interior_3_4161e08e.PNG',
  mainAlt: 'Strength isnt given, its earned rep by rep wall inside DreamBig Fitness turf and cardio floor',
  actionImage: '/assets/aistudio/workout_1_8557576b.PNG',
  actionAlt: 'Member performing a rowing workout at DreamBig Fitness',
  teamImage: '/assets/aistudio/team_4600d156.PNG',
  teamAlt: 'DreamBig Fitness trainers and support staff in uniform',
};

export const REVIEWS_DATA = {
  ratingValue: '4.9',
  ratingMax: '5',
  totalRatings: 481,
  featuredQuote:
    'Clean and well maintained gym. Helpful and friendly Staff. Good range of equipment for cardio and weight training.',
  featuredSource: 'Verified Google Review · DreamBig Fitness, Sanaswadi',
  highlights: [
    { label: 'Clean & Well-Maintained', detail: 'Highlighted in member reviews' },
    { label: 'Helpful & Friendly Staff', detail: 'Supportive coaching team' },
    { label: 'Cardio & Weight Equipment', detail: 'Complete training floor' },
  ],
};

export const MEMBERSHIP_EFFECTIVE_DATE = 'Effective from 14/09/2026';

export const MALE_PLANS: MembershipPlan[] = [
  { duration: '1 Month', originalPrice: 1500, newPrice: 1200, discount: '20% OFF' },
  { duration: '3 Months', originalPrice: 4500, newPrice: 3000, discount: '33.30% OFF' },
  { duration: '6 Months', originalPrice: 9000, newPrice: 6000, discount: '33.30% OFF' },
  { duration: '12 Months', originalPrice: 18000, newPrice: 9000, discount: '50% OFF', isPopular: true },
];

export const FEMALE_PLANS: MembershipPlan[] = [
  { duration: '1 Month', originalPrice: 1500, newPrice: 800, discount: '46.70% OFF' },
  { duration: '3 Months', originalPrice: 4500, newPrice: 1800, discount: '60% OFF' },
  { duration: '6 Months', originalPrice: 9000, newPrice: 3600, discount: '60% OFF' },
  { duration: '12 Months', originalPrice: 18000, newPrice: 7000, discount: '61.10% OFF', isPopular: true },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-floor-wide',
    src: '/assets/aistudio/machin_3_6b5ab4fd.PNG',
    alt: 'Main training floor with strength machines, turf lane, and cardio row',
    caption: 'Main Training Floor & Turf Zone',
    category: 'floor',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-cardio',
    src: '/assets/aistudio/workout_ffcc0873.PNG',
    alt: 'Members training on treadmills and spin cycles at DreamBig Fitness',
    caption: 'Cardio Row · Treadmills & Spin Bikes',
    category: 'floor',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-rowing',
    src: '/assets/aistudio/workout_1_8557576b.PNG',
    alt: 'Member training on Viva Fitness rowing machine',
    caption: 'Rowing & Conditioning',
    category: 'floor',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-zumba-live',
    src: '/assets/aistudio/zumba_3de28796.PNG',
    alt: 'Zumba group session inside DreamBig Fitness Zumba section',
    caption: 'Zumba Studio Sessions',
    category: 'classes',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-studio-empty',
    src: '/assets/aistudio/interior_2_7fbcf166.PNG',
    alt: 'Spacious wooden-floor Zumba and group workout studio with hexagonal lighting',
    caption: 'Dedicated Zumba & Functional Studio',
    category: 'classes',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-team',
    src: '/assets/aistudio/team_4600d156.PNG',
    alt: 'DreamBig Fitness coaching team standing on the gym floor',
    caption: 'DreamBig Coaching & Floor Team',
    category: 'community',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-yoga',
    src: '/assets/aistudio/for_yoga_1_4d885daf.PNG',
    alt: 'Outdoor morning group yoga session with mats',
    caption: 'Group Yoga & Breathing Sessions',
    category: 'classes',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-trek',
    src: '/assets/aistudio/IMG_1062_625bb376.PNG',
    alt: 'DreamBig Fitness community outdoor trek in misty hills',
    caption: 'Community Outdoor Trekking',
    category: 'community',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-machines-2',
    src: '/assets/aistudio/machine_2_34e04853.PNG',
    alt: 'Strength equipment corner with pull-up assist and chest press machines',
    caption: 'Strength Equipment Zone',
    category: 'floor',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-lobby',
    src: '/assets/aistudio/interir_1_ed07687d.PNG',
    alt: 'Clean gym reception wall with DreamBig Fitness banner and member rules',
    caption: 'Clean Lobby & Member Guidelines',
    category: 'community',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-seminar',
    src: '/assets/aistudio/session__2_30d124b1.PNG',
    alt: 'Health and wellness seminar conducted inside DreamBig Fitness',
    caption: 'Health & Nutrition Seminars',
    category: 'community',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-bca',
    src: '/assets/aistudio/IMG_1092_648481ff.PNG',
    alt: 'Body composition scale and nutrition shelf at DreamBig Fitness',
    caption: 'Body Composition & Nutrition Desk',
    category: 'floor',
    spanClass: 'md:col-span-1',
  },
];

export const FINAL_CTA_MEDIA = {
  image: '/assets/aistudio/interior_3_4161e08e.PNG',
  alt: 'Mirrored turf zone and cardio treadmills at DreamBig Fitness Sanaswadi',
};

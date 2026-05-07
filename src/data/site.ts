export const CONTACT = {
  phoneDisplay: "(+234) 8082538837",
  phoneTel: "+2348082538837",
  email: "drisaelbubafoundation@gmail.com",
  addressLines: ["No.1a Kashim Ibrahim Street", "Jos, Plateau State, Nigeria"],
  hours: [
    "Monday – Friday: 09:00 – 23:00",
    "Sunday: 09:00 – 16:00",
  ],
  social: [
    { label: "YouTube", href: "https://www.youtube.com/@DrIsaElbubaFoundationTV" },
    { label: "Instagram", href: "https://www.instagram.com/dr.isaelbubafoundation1/" },
    { label: "Facebook", href: "https://web.facebook.com/isaelbubafoundation" },
    { label: "X", href: "https://x.com/dr.isaelbubafoundation1" },
  ],
};

/** WhatsApp `wa.me` link using the foundation line (`CONTACT.phoneTel`). */
export function contactWhatsAppLink(body: string): string {
  const digits = CONTACT.phoneTel.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
}

export const DONATION = {
  bankName: "Zenith Bank",
  accountName: "Dr. Isa El-Buba Foundation",
  accountNumber: "1229071952",
};

/** Home “Impact at a glance” cards — grounded in outreach & skills cohort numbers you documented. */
export const IMPACT_STATS = [
  {
    value: "850+",
    label: "applications to recent skills & livelihood initiatives",
  },
  {
    value: "380",
    label: "graduates completing trade-based training & entrepreneurship support",
  },
  {
    value: "1,000+",
    label: "internally displaced families reached with primary care & check-ups",
  },
  {
    value: "1000+",
    label: "women supported through medical outreach missions (e.g. Fusa outreach)",
  },
] as const;

export const PROGRAMS = [
  {
    slug: "y-lift",
    title: "Youth Empowerment (Y-LIFT)",
    focusImageFile: "Youth Empowerment1.jpg",
    focusGalleryFiles: ["Youth Empowerment1.jpg", "Youth Empowerment2.jpg"] as const,
    short:
      "Youth Leadership Initiative for Transformation—a one-day clinic turning students into community changemakers.",
    excerpt:
      "We run Youth Leadership Initiative for Transformation (Y-LIFT): a lively one-day clinic that inspires pupils to become changemakers through hands-on workshops in critical thinking, communication, and problem-solving—equipping participants to act ethically at school and beyond.",
  },
  {
    slug: "health-outreach",
    title: "Health Outreach",
    focusImageFile: "Health Outreach1.jpeg",
    focusGalleryFiles: ["Health Outreach1.jpeg", "Health Outreach2.jpg"] as const,
    short: "Free medical missions serving underserved neighbourhoods and displaced families.",
    excerpt:
      "Medical missions bring clinicians and volunteers where care is scarce. Hundreds of women have been treated at initiatives such as the Fusa outreach, while broader efforts have supplied primary healthcare—including check-ups, malaria testing, maternal support, and hygiene education—to over 1,000 internally displaced families.",
  },
  {
    slug: "gender-justice",
    title: "Gender Justice & GBV Prevention",
    focusImageFile: "gender-justice1.jpg",
    focusGalleryFiles: ["gender-justice1.jpg", "gender-justice2.jpg"] as const,
    short: "Community campaigns, sensitisation walks, and school dialogues during 16 Days of Activism and beyond.",
    excerpt:
      "We convene women and men through trainings and mobilisations—including the 16 Days of Activism. Community walks, classroom sensitisation, health services and facilitated dialogues dismantle stereotypes, promote equity, and grow practical GBV prevention knowledge.",
  },
  {
    slug: "king-solomon-skills",
    title: "Economic Empowerment",
    focusImageFile: "Economic Empowerment1.jpg",
    focusGalleryFiles: ["Economic Empowerment1.jpg", "Economic Empowerment2.jpeg"] as const,
    short: "King Solomon Skills, microfinance support, and trades that launch micro-enterprises.",
    excerpt:
      "Programmes combine skills academies—such as King Solomon—with microloan access so entrepreneurs can thrive. During a recent cohort the initiative attracted 850 applicants while 380 people graduated carrying practical trade competencies and strengthened pathways into business.",
  },
  {
    slug: "child-protection",
    title: "Child Protection",
    focusImageFile: "Child Protection1.jpg",
    focusGalleryFiles: ["Child Protection1.jpg", "Child Protection2.jpg"] as const,
    short: "School partnerships, safeguarding policy advocacy, and teacher training as vigilant “safe adults.”",
    excerpt:
      "We embed protection within schools and communities. When sensitisation surfaced serious abuse disclosures, coordinated responses with authorities supported learners and amplified calls for tighter child safety policies—while trainings position teachers as vigilant “safe adults” within safer school cultures.",
  },
  {
    slug: "agriculture-training",
    title: "Agriculture Training",
    focusImageFile: "Agriculture Training1.jpg",
    focusGalleryFiles: ["Agriculture Training1.jpg", "Agriculture Training2.jpg"] as const,
    short: "Partner-led agri-skilling with SCAAD for food security and youth-led agribusiness.",
    excerpt:
      "Collaborating with SCAAD we deliver modern agronomy and home-scale food-production skills—boosting diets, incomes, and environmental stewardship—so young people graduate both feeding their households and prototyping agribusinesses rooted in resilient local farming.",
  },
] as const;

const publicBase = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** Build URL for a file under `public/` (each path segment is encoded for spaces and special characters). */
export function publicAsset(relativePath: string): string {
  const trimmed = relativePath.replace(/^\/+/, "");
  if (!trimmed) return publicBase;
  return `${publicBase}${trimmed.split("/").map(encodeURIComponent).join("/")}`;
}

/** `public/gallery/` — photo wall on Stories & media. */
export function galleryImageUrl(fileName: string): string {
  return publicAsset(`gallery/${fileName}`);
}

const STORY_COVER_DIR = "our story";

/** Featured image served from `public/our story/` (see `storyCoverUrl`). */
export function storyCoverUrl(coverImageFile: string): string {
  return publicAsset(`${STORY_COVER_DIR}/${coverImageFile}`);
}

export type Story = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  /** File name in `public/our story/` (see `storyCoverUrl`). */
  coverImageFile: string;
  /** Extra file names tried in order if the primary image fails (e.g. em dash vs slug on disk). */
  coverImageFallbackFiles?: string[];
  body: string[];
  /** YouTube embed ID only (no URL or query params). Shown below the article body when set. */
  youtubeId?: string;
};

export const STORIES: Story[] = [
  {
    slug: "interfaith-gender-justice",
    title: "Interfaith Gender Justice",
    category: "Peace & justice",
    date: "2025-12-02",
    excerpt:
      "Working with Muslim and Christian leaders—we co-hosted Breaking the Silence in Jos and advanced commitments on SGBV with the Side-by-Side movement.",
    coverImageFile: "Interfaithgenderjustice.jpg",
    body: [
      "We regularly collaborate with Muslim and Christian leaders to champion women’s rights. In March 2025 we co-hosted a Breaking the Silence conference in Jos, bringing together pastors, imams and traditional chiefs to pledge action against SGBV. Participants shared testimonies of survivors and developed concrete commitments to change teachings and policies. This landmark interfaith event – part of our work with the global Side-by-Side movement – set the tone for inclusive gender-justice efforts in the region.",
    ],
  },
  {
    slug: "medical-outreaches",
    title: "Medical Outreaches",
    category: "Health",
    date: "2025-12-02",
    excerpt:
      "Teams reached remote areas and IDP camps—from Chakarum Village to Mangu—with care, counseling, and relief for more than 1,000 families.",
    coverImageFile: "Medicaloutreaches.jpg",
    body: [
      "In the past year we sent teams to remote areas and camps. For example, read our report on Chakarum Village, where our clinic served over 300 people and identified urgent needs for clean water. We also covered the Mangu IDP Camp mission, where we provided health care, counseling, and kits to more than 1,000 displaced families. These posts include photos and quotes from doctors and beneficiaries, capturing the relief and gratitude of those we served.",
    ],
    youtubeId: "_G4iX3T5__g",
  },
  {
    slug: "skills-graduation-spotlight",
    title: "Graduation spotlight — skills that open doors",
    category: "Livelihoods",
    date: "2025-12-15",
    excerpt:
      "A day of insight and impact in Jos—keynotes, panels across Fashion, ICT, Agriculture, Media, and Entrepreneurship, and students ready to lead.",
    coverImageFile: "Graduationspotlightskillsthatopendoors.jpg",
    body: [
      "What a momentous gathering it was — a day of insight, inspiration, and impact!",
      "From our keynote session, which set the pace for deep reflection on the future of work and the place of young people in a fast-evolving digital world, to our panel discussions that explored practical wisdom from voices across Fashion, ICT, Agriculture, Media, and Entrepreneurship, every conversation stirred a renewed sense of possibility in the hearts of our youth.",
      "We were truly honored to host students from various secondary schools across Jos North and beyond — eager minds who represent the promise of tomorrow. Your enthusiasm and curiosity gave this conference its heartbeat.",
      "Our sincere appreciation goes to our Keynote Speaker, our distinguished Panelists, the Dr. Isa El-buba Foundation team, and every volunteer who made this vision a reality. Your commitment to empowering young minds is deeply valued.",
      "Together, we are building the future — one inspired, skilled, and digitally aware young leader at a time.",
    ],
    youtubeId: "PmiWCCiw1LI",
  },
];

/** DISEF logo in `public/diseflogo.png` (served from site root; respects Vite `base`). */
export const DISEF_LOGO_SRC = `${publicBase}diseflogo.png`;

/** Home / About pages — `public/aboutus.png`. */
export const ABOUT_US_IMAGE_SRC = `${publicBase}aboutus.png`;

/** `public/Where we focus/` — default file name is `{title}.png`. Use `focusImageFile` when the title contains characters that break URLs (e.g. `&`) or you prefer a slug-based file name. */
const WHERE_WE_FOCUS_DIR = "Where we focus";

export type ProgramImageSource = {
  title: string;
  /** Overrides default `${title}.png` when your file name differs slightly. */
  focusImageFile?: string;
  /** Two photos on `/our-work/:slug`; file names + extensions must match `public/Where we focus/` exactly. */
  focusGalleryFiles?: readonly [string, string];
};

export function programGalleryImageUrl(imageFileName: string): string {
  return `${publicBase}${encodeURIComponent(WHERE_WE_FOCUS_DIR)}/${encodeURIComponent(imageFileName)}`;
}

export function programFocusImageUrl(program: ProgramImageSource): string {
  const fileName = program.focusImageFile ?? `${program.title}.png`;
  return `${publicBase}${encodeURIComponent(WHERE_WE_FOCUS_DIR)}/${encodeURIComponent(fileName)}`;
}

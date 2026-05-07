import { publicAsset } from "@/data/site";

/** Team portraits: `public/our team/`. Theory-of-change photos: `public/about/` (e.g. `theoryofchange.jpeg`). */
const teamImg = (filename: string) => publicAsset(`our team/${filename}`);
const theoryImg = (filename: string) => publicAsset(`about/${filename}`);

export const LEADERSHIP_INTRO =
  "The Foundation is led by Prophet Dr. Isa El-Buba (Chairman) and Mrs. Deborah El-buba Atubi (Executive Director), with Dr. Orinya Agbaji serving as Programme Director. Prophet Isa El-buba brings decades of pastoral and community experience to the role. Pastor Deborah, a respected leader in Plateau State, guides our daily programs and is a dynamic advocate (she co-leads interfaith gender justice initiatives, for example). Our broader management team and volunteers share these values, working together toward our common goals.";

export const LEADERSHIP_TEAM = [
  {
    name: "Prophet (Dr) Isa El-Buba",
    role: "Founder / Chairman",
    imageSrc: teamImg("prophetisa.jpg"),
    imageAlt: "Prophet Dr. Isa El-Buba, Founder and Chairman",
  },
  {
    name: "Deborah El-Buba Atubi",
    role: "Director",
    imageSrc: teamImg("deborah.png"),
    imageAlt: "Deborah El-Buba Atubi, Director",
  },
  {
    name: "Dr. Orinya Agbaji",
    role: "Programme Director",
    imageSrc: teamImg("dr.orinya.jpg"),
    imageAlt: "Dr. Orinya Agbaji, Programme Director",
  },
] as const;

export const IASPIRE_VALUES = [
  { letter: "I", word: "Integrity" },
  { letter: "A", word: "Accountability" },
  { letter: "S", word: "Social Justice" },
  { letter: "P", word: "Perseverance" },
  { letter: "I", word: "Inclusivity" },
  { letter: "R", word: "Resilience" },
  { letter: "E", word: "Empowerment" },
] as const;

export const THEORY_OF_CHANGE_IMAGES = [
  {
    src: theoryImg("theoryofchange1.jpeg"),
    alt: "Theory of change — grassroots programmes and learning",
  },
  {
    src: theoryImg("theoryofchange.jpg"),
    alt: "Theory of change — lasting impact in communities",
  },
] as const;

export const THEORY_OF_CHANGE_BODY =
  "At our core is the belief that sustainable peace and development happen when people are empowered to solve their own problems. We invest in education, skills training, and economic programs so individuals can break cycles of poverty. We advocate for inclusion and political participation so marginalized voices influence policy. We build partnerships and use data to constantly improve. In short, we seed change at the grassroots level—then nurture it over the long term. As we say, our integrated approach “ensures that programs remain effective and adaptable,” leading to “a more equitable, peaceful, and sustainable society.”";

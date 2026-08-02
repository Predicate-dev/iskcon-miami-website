export type Program = {
  start: string;
  end?: string;
  name: string;
  note?: string;
};

/** Monday through Saturday follow the same order of programs. */
export const weekdaySchedule: Program[] = [
  { start: "4:30 AM", end: "5:00 AM", name: "Mangala-arati" },
  { start: "5:00 AM", end: "5:15 AM", name: "Tulasi-puja" },
  { start: "5:15 AM", end: "7:15 AM", name: "Japa Meditation" },
  { start: "7:15 AM", end: "7:20 AM", name: "Greeting the Deities Arati" },
  { start: "7:20 AM", end: "7:45 AM", name: "Srila Prabhupada's Guru-puja" },
  { start: "7:45 AM", end: "8:45 AM", name: "Srimad-Bhagavatam Class" },
  { start: "12:00 PM", end: "12:30 PM", name: "Raja-bhoga Arati" },
  { start: "4:15 PM", end: "4:30 PM", name: "Afternoon Arati" },
  { start: "6:30 PM", end: "7:00 PM", name: "Gaura Arati" },
  { start: "7:00 PM", end: "7:30 PM", name: "Bhagavad-gita Class" },
  { start: "7:30 PM", name: "Temple Closes" }
];

/** Sunday mornings match the weekday order; the evening opens into the feast. */
export const sundayEvening: Program[] = [
  { start: "6:30 PM", end: "7:15 PM", name: "Bhagavad-gita Class" },
  { start: "7:15 PM", end: "8:15 PM", name: "Prasadam Feast Served" },
  { start: "8:15 PM", end: "8:30 PM", name: "Final Evening Arati" },
  { start: "8:30 PM", name: "Temple Closes" }
];

export type Festival = {
  name: string;
  date: string;
  iso: string;
  note?: string;
};

export const festivals: Festival[] = [
  {
    name: "Radha-Govinda Swing Festival",
    date: "Sunday, August 23, 2026",
    iso: "2026-08-23",
    note: "Jhulana-yatra — the Deities are honored on a decorated swing."
  },
  {
    name: "Lord Balarama's Appearance Day",
    date: "Thursday, August 27, 2026",
    iso: "2026-08-27",
    note: "Fasting is observed until noon."
  },
  {
    name: "Sri Krishna Janmastami",
    date: "Friday, September 4, 2026",
    iso: "2026-09-04",
    note: "The appearance of Lord Krishna. Fasting until midnight."
  },
  {
    name: "Srila Prabhupada's Vyasa-puja",
    date: "Saturday, September 5, 2026",
    iso: "2026-09-05",
    note: "The appearance day of our Founder-Acarya."
  },
  {
    name: "Sri Radhastami",
    date: "Friday, September 18, 2026",
    iso: "2026-09-18",
    note: "The appearance of Srimati Radharani. Fasting until noon."
  },
  {
    name: "Sri Govardhana-puja",
    date: "Monday, November 9, 2026",
    iso: "2026-11-09",
    note: "The offering of the Govardhana hill of prasadam."
  },
  {
    name: "Advent of Bhagavad-gita",
    date: "Sunday, December 20, 2026",
    iso: "2026-12-20",
    note: "Gita Jayanti — the day the Bhagavad-gita was spoken."
  }
];

export type Observance = {
  date: string;
  iso: string;
  name: string;
  fast?: string;
};

export const observances: Observance[] = [
  { date: "August 8, 2026", iso: "2026-08-08", name: "Kamika Ekadasi", fast: "Fasting from grains and beans" },
  { date: "August 23, 2026", iso: "2026-08-23", name: "Radha-Govinda Swing Festival" },
  { date: "August 27, 2026", iso: "2026-08-27", name: "Lord Balarama's Appearance Day", fast: "Fast until noon" },
  { date: "September 4, 2026", iso: "2026-09-04", name: "Sri Krsna Janmastami", fast: "Fast until midnight" },
  { date: "September 5, 2026", iso: "2026-09-05", name: "Srila Prabhupada's Appearance Day" },
  { date: "September 18, 2026", iso: "2026-09-18", name: "Radhastami", fast: "Fast until noon" },
  { date: "September 23, 2026", iso: "2026-09-23", name: "Sri Vamana Dvadasi" },
  { date: "September 26, 2026", iso: "2026-09-26", name: "Purnima", fast: "Milk fasting observed" }
];

export type Deity = {
  name: string;
  description: string;
};

export const deities: Deity[] = [
  {
    name: "Sri Sri Radha-Vrajabihari",
    description:
      "The presiding Deities of the temple, installed in 1983 on the appearance day of Lord Caitanya. Daily worship centers on Their altar."
  },
  {
    name: "Lord Jagannatha, Lord Balarama and Lady Subhadra",
    description:
      "Installed on Janmastami in 1986. Their forms travelled to Miami by ship, arriving on the day of Ratha-yatra."
  },
  {
    name: "Sri Sri Gaura-Nitai",
    description:
      "Lord Caitanya and Lord Nityananda, present in both large and small forms. The large Deities were installed on April 1, 1974."
  },
  {
    name: "Srila Prabhupada and Srila Bhaktisiddhanta",
    description:
      "Murti forms of the Founder-Acarya and his spiritual master, honored each morning during Guru-puja."
  }
];

export type Milestone = {
  year: string;
  title: string;
  detail: string;
};

export const history: Milestone[] = [
  { year: "1970", title: "A community begins", detail: "The Miami temple is established." },
  {
    year: "1972",
    title: "Daily worship starts",
    detail: "Regular Deity worship begins at a location on Mary Street in Coconut Grove."
  },
  { year: "1973", title: "Incorporation", detail: "The temple is formally incorporated." },
  {
    year: "1974",
    title: "Gaura-Nitai installed",
    detail: "The community moves to Kumquat Street, where the large Gaura-Nitai Deities are installed on April 1."
  },
  {
    year: "1975",
    title: "Srila Prabhupada's visit",
    detail: "The Founder-Acarya visits the Miami community for three days."
  },
  {
    year: "1979",
    title: "Miami Beach",
    detail: "The temple relocates to a former hotel on Collins Avenue in Miami Beach."
  },
  {
    year: "1983",
    title: "Radha-Vrajabihari installed",
    detail: "The presiding Deities are installed on the appearance day of Lord Caitanya."
  },
  {
    year: "1986",
    title: "Lord Jagannatha arrives",
    detail: "Jagannatha, Balarama and Subhadra are installed on Janmastami, having arrived by ship on Ratha-yatra day."
  },
  {
    year: "1989",
    title: "Home in Coconut Grove",
    detail: "The temple moves to 3220 Virginia Street, where it stands today."
  }
];

export type ClassSubject = {
  title: string;
  description: string;
};

export const classSubjects: ClassSubject[] = [
  {
    title: "Srimad-Bhagavatam",
    description: "The morning class, following the text verse by verse after Guru-puja."
  },
  {
    title: "Bhagavad-gita",
    description: "The evening class, held after Gaura Arati every day of the week."
  },
  {
    title: "Caitanya-caritamrta",
    description: "The life and teachings of Sri Caitanya Mahaprabhu."
  },
  {
    title: "Nectar of Instruction",
    description: "Rupa Gosvami's short manual on the practice of devotional life."
  },
  {
    title: "Prabhupada Nectar",
    description: "Readings and remembrances drawn from the life of the Founder-Acarya."
  },
  {
    title: "Vaisnava Etiquette",
    description: "How devotees relate to one another, to the Deities, and to guests."
  }
];

export type DonationMethod = {
  name: string;
  description: string;
  detail?: string;
};

export const donationMethods: DonationMethod[] = [
  {
    name: "Zelle",
    description: "Send directly from your bank app with no processing fee, so the full amount reaches the temple.",
    detail: "Contact the temple office for the current Zelle address."
  },
  {
    name: "PayPal",
    description: "Give by card or PayPal balance, as a one-time gift or a recurring monthly contribution."
  },
  {
    name: "Check",
    description: "Mail a check to the temple's mailing address.",
    detail: "3692 Grand Avenue #491, Miami, FL 33133"
  },
  {
    name: "Domestic Wire Transfer",
    description: "For larger gifts sent from a US bank. The office will provide routing details on request."
  },
  {
    name: "International Wire Transfer",
    description: "For gifts sent from outside the United States, including SWIFT details on request."
  }
];

export type Resource = {
  name: string;
  href: string;
  description: string;
};

export const resources: Resource[] = [
  {
    name: "ISKCON Child Protection Office",
    href: "https://safetemple.org/",
    description: "The society-wide office responsible for the safety and protection of children."
  },
  {
    name: "Founder-Acarya",
    href: "https://founderacharya.com/",
    description: "A dedicated resource on the life and position of Srila Prabhupada."
  },
  {
    name: "Vedabase",
    href: "https://vedabase.io/en/",
    description: "The complete searchable library of Srila Prabhupada's books, letters and lectures."
  },
  {
    name: "Vanipedia",
    href: "https://vanipedia.org/wiki/Main_Page",
    description: "An encyclopedia of Srila Prabhupada's teachings, organized by topic."
  },
  {
    name: "ISKCON Desire Tree",
    href: "https://iskcondesiretree.com/",
    description: "A large collection of devotional media, art, audio and reading material."
  },
  {
    name: "ISKCON News",
    href: "https://iskconnews.org/",
    description: "News and reporting from ISKCON communities around the world."
  },
  {
    name: "Bhagavata Vedic College",
    href: "https://bhagavatavediccollege.org/",
    description: "Structured study of the Vaisnava scriptures, affiliated with our community."
  }
];

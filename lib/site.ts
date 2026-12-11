/**
 * Site-wide content and settings. Source of truth for copy is docs/ (brand.md,
 * content.md, people.md, configuration.md); keep the two in step.
 */

export const site = {
  name: "FREKVNCY",
  location: "Lucknow, India",
  contactEmail: "frekvncy@gmail.com",
  /** Leave empty until the real profile URL is known; the link is hidden while empty. */
  instagramUrl: "",
  /** Optional form service URL that accepts JSON POSTs. Empty → enquiries open the visitor's email app. */
  formEndpoint: "",
  /** Site credit in the footer. */
  credit: { name: "Mridul Roy", url: "https://d4rkr0n1n.github.io" },
};

export const ticker = [
  "PEOPLE OVER SCREENS",
  "MUSIC WITHOUT BOUNDARIES",
  "STRANGERS TO STORIES",
  "CREATIVE FREEDOM",
  "THE CITY IS BETTER OFFLINE",
];

export const about = {
  intro:
    "FREKVNCY is an independent offline social community creating spaces for people to meet beyond the usual nightlife routine.",
  statement: "We're here for the people you haven't met yet.",
  body: [
    "It started with a simple question: what if meeting new people didn't have to mean going to another ordinary club or scrolling through another social platform?",
    "FREKVNCY brings together people who are curious about music, culture and new experiences. We host thoughtfully curated gatherings—from house parties and underground sounds to creative sessions and community-led experiences.",
    "We care about the energy in a room, the conversations that happen unexpectedly and the feeling of finding your people. We're building a culture, not just filling a venue.",
  ],
  values: [
    { title: "Real connection", label: "People first" },
    { title: "Open culture", label: "Music & creativity" },
    { title: "Offline energy", label: "Experience it IRL" },
  ],
};

export const founder = {
  name: "Mugdha Roy",
  role: "Founder & Community Director",
  /** Portrait in public/; empty hides it. */
  photo: "/founder/mugdha-roy.jpeg",
  /** Founder's letter (docs/people.md). */
  note: [
    "FREKVNCY started with a simple thought — what if meeting people could feel a little more natural, meaningful, and real?",
    "I wanted to create a space where people could come as they are, discover new experiences, share music, express themselves, and connect without the pressure of fitting in.",
    "What started as a little idea has slowly become a community of beautiful people, shared moments, and memories I never imagined.",
    "I’m still learning, growing, and figuring things out along the way. But if FREKVNCY makes even a few people feel a little less alone and a little more connected, it means everything to me.",
  ],
  signoff: "With love,",
  quote:
    "I didn't want to build another party page. I wanted to build a space where people could walk in as strangers and leave with stories, connections and memories. FREKVNCY is still evolving, and we're just getting started.",
};

export const team = [
  {
    name: "Aditya",
    area: "Marketing",
    initials: "AD",
    role: "Marketing & creative",
    description:
      "Marketing, creative ideas and helping shape how FREKVNCY shows up and connects with its community.",
  },
  {
    name: "Shafaj",
    area: "Visuals",
    initials: "SH",
    role: "Video / editing / recording",
    description:
      "Video editing and recording, capturing the energy, people and moments that make each experience memorable.",
  },
  {
    name: "Arjun",
    area: "Management",
    initials: "AR",
    role: "Management & operations",
    description:
      "Management and operations, helping coordinate the moving parts behind our events and community.",
  },
];

export const collab = {
  intro:
    "Have a brand that belongs in our world? Want to sponsor an experience, play a set, bring a venue into the mix or build something unexpected together? Choose a category and tell us about it. The FREKVNCY team would love to hear from you.",
  types: [
    "Brand collaborations",
    "Sponsorships & partnerships",
    "Artists, DJs & performers",
    "Venue & experience partners",
    "Creators & community ideas",
  ],
  enquiryTypes: [
    "Brand collaboration",
    "Sponsorship",
    "Artist / DJ collaboration",
    "Venue partnership",
    "Creator / influencer collaboration",
    "Community / volunteer",
    "Other",
  ],
};

/** Frequency-modulation art in the hero (components/FmWave.tsx). */
export const signal = {
  hint: "Slide across to modulate",
  rows: [
    { label: "MESSAGE", meaning: "The people" },
    { label: "CARRIER", meaning: "The music" },
    { label: "FM SIGNAL", meaning: "The night" },
  ],
  alt: "Animated frequency-modulation diagram: a slow message wave (the people), a fast carrier wave (the music), and the lime FM signal (the night), whose waves bunch together wherever the message peaks.",
};

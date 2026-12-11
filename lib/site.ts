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
  note: [
    "FREKVNCY started with a simple thought: what if meeting new people didn't have to mean going to another ordinary club or scrolling through another social platform?",
    "What if we could create something different? A space where people could meet organically, discover underground music, explore creative experiences and become part of something bigger.",
    "That thought became FREKVNCY. Today, we're building a culture around offline connections, underground music, house parties and experiences that bring different people together. The vision is to create something beyond conventional nightlife and eventually grow beyond Lucknow.",
  ],
  quote:
    "I didn't want to build another party page. I wanted to build a space where people could walk in as strangers and leave with stories, connections and memories. FREKVNCY is still evolving, and we're just getting started.",
};

export const team = [
  {
    name: "Aditya",
    area: "Marketing",
    initials: "A",
    role: "Marketing & creative",
    description:
      "Marketing, creative ideas and helping shape how FREKVNCY shows up and connects with its community.",
  },
  {
    name: "Arjun",
    area: "Management",
    initials: "AR",
    role: "Management & operations",
    description:
      "Management and operations, helping coordinate the moving parts behind our events and community.",
  },
  {
    name: "Shafaz",
    area: "Visuals",
    initials: "S",
    role: "Video / editing / recording",
    description:
      "Video editing and recording, capturing the energy, people and moments that make each experience memorable.",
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

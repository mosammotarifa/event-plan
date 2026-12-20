export const EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "Private Party",
  "Other",
];

export const SERVICE_OPTIONS = [
  "Wedding Planning",
  "Venue Selection",
  "Wedding Decoration",
  "Catering Management",
  "Guest Management",
];

export const BUDGET_OPTIONS = [
  "Below ৳50,000",
  "৳50,000 - ৳1,00,000",
  "৳1,00,000 - ৳3,00,000",
  "৳3,00,000 - ৳5,00,000",
  "Above ৳5,00,000",
  "Not Decided Yet",
];

export const CONSULTATION_TEAMS = [
  {
    id: "wedding-plan",
    name: "Team Wedding Plan",
    tagline: "Weddings, Gaye Holud & Receptions",
    description:
      "Dedicated specialists for wedding timelines, venue styling, rituals, and vendor management.",
  },
  {
    id: "corporate-plan",
    name: "Team Corporate Plan",
    tagline: "Conferences, Galas & Brand Launches",
    description:
      "Structured corporate planners for executive summits, product launches, and company events.",
  },
  {
    id: "special-plan",
    name: "Team Special Plan",
    tagline: "Birthdays, Engagements & Private Events",
    description:
      "Creative planners for milestone birthdays, engagements, anniversaries, and custom celebrations.",
  },
];

export const CONSULTATION_TEAM_MAP = Object.fromEntries(
  CONSULTATION_TEAMS.map((team) => [team.id, team]),
);

export const CONSULTATION_TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export const PUBLIC_NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Your Booking", href: "/your-booking" },
  { name: "Contact Us", href: "/contact-us" },
];

export const site = {
  name: "ISKCON Miami",
  legalName: "Miami ISKCON Temple",
  description:
    "The Hare Krishna temple in Coconut Grove — daily worship, classes, festivals, and prasadam, open to everyone.",
  url: "https://iskconmiami.org",
  address: "3220 Virginia Street, Coconut Grove, FL 33133",
  mailingAddress: "3692 Grand Avenue #491, Miami, FL 33133",
  phone: "305-867-6268",
  phoneHref: "+13058676268",
  email: "devotionalservice@iskconmiami.org",
  whatsapp: "https://chat.whatsapp.com/Li4DcmOFy8SD2R92rsjvb0",
  social: {
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    instagram: "https://www.instagram.com/"
  }
};

// Routes whose hero is a full-bleed photo that the header sits over — these need
// light type and a scrim until the page scrolls and the bar gains a background.
export const photoHeroRoutes = new Set(["/", "/visit", "/schedule", "/deities", "/classes", "/festivals"]);

export const navLinks = [
  { href: "/visit", label: "Visit" },
  { href: "/schedule", label: "Schedule" },
  { href: "/deities", label: "Deities" },
  { href: "/festivals", label: "Festivals" },
  { href: "/classes", label: "Classes" },
  { href: "/donate", label: "Donate" }
];

export const footerLinks = [
  { href: "/visit", label: "Directions & Parking" },
  { href: "/schedule", label: "Temple Timings" },
  { href: "/calendar", label: "Vaisnava Calendar" },
  { href: "/founder", label: "Founder-Acarya" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" }
];

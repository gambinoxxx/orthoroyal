// Single source of truth for contact details and per-page SEO text.
// Used by the React components and by scripts/prerender.js.
export const SITE_URL = "https://www.orthoroyal.com.ng";

// Calls and WhatsApp: the number on the clinic's Google listing.
export const PHONE_DISPLAY = "0916 080 1141";
export const PHONE_LINK = "tel:+2349160801141";
export const EMAIL = "adewemimo@orthoroyal.com.ng";
export const WHATSAPP_LINK =
  "https://wa.me/2349160801141?text=" +
  encodeURIComponent("Hello Orthoroyal, I would like to book a consultation.");

export const SOCIALS = [
  { label: "Facebook", icon: "bi-facebook", href: "https://www.facebook.com/share/r/16onM3MSJz/?mibextid=wwXIfr" },
  { label: "TikTok", icon: "bi-tiktok", href: "https://www.tiktok.com/@orthoroyal17" },
  { label: "Instagram", icon: "bi-instagram", href: "https://www.instagram.com/reel/DMkZUijpLNa/?igsh=MWV1eGE5dGJjNjl5bA==" },
];

export const PAGES = {
  "/": {
    title: "Prosthetics & Orthotics Clinic in Lagos | Orthoroyal",
    description:
      "Orthoroyal fits, repairs and maintains prosthetic limbs in Lagos, Nigeria, with rehabilitation support. Call or WhatsApp us to book a consultation.",
  },
  "/about": {
    title: "About Our Prosthetics Clinic in Lagos | Orthoroyal",
    description:
      "Meet Orthoroyal, a Lagos prosthetics and orthotics clinic making quality limb care and rehabilitation accessible to people across Nigeria and Africa.",
  },
  "/services": {
    title: "Prosthetic Limb Services & Repairs Lagos | Orthoroyal",
    description:
      "Prosthetic consultations, device maintenance and repairs, advanced components and rehabilitation support, all from one clinic in Odi-Olowo, Lagos.",
  },
  "/contact": {
    title: "Contact Orthoroyal Prosthetics | Book in Lagos",
    description:
      "Call, WhatsApp or email Orthoroyal to book a prosthetic consultation. Visit us at 9 Ibiteye Street, off Adeshiyan Street, Odi-Olowo, Lagos.",
  },
};

export const NOT_FOUND = {
  title: "Page Not Found | Orthoroyal Prosthetics",
  description: "This page could not be found. Return to the Orthoroyal homepage.",
};

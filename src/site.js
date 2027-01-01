// Single source of truth for contact details and per-page SEO text.
// Used by the React components and by scripts/prerender.js.
export const SITE_URL = "https://www.orthoroyal.com.ng";

// The number on the clinic's Google listing and Facebook page.
export const PHONE_DISPLAY = "0916 080 1141";
export const PHONE_LINK = "tel:+2349160801141";
export const WHATSAPP_NUMBER = "2349160801141";
export const EMAIL = "info@orthoroyal.com.ng";
export const WHATSAPP_LINK =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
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
  "/services/consultations": {
    title: "Prosthetic Consultation in Lagos | Orthoroyal",
    description:
      "Book a prosthetic assessment in Lagos. We study your body, routine and goals, then agree a clear plan for your first artificial limb or an upgrade.",
  },
  "/services/maintenance": {
    title: "Artificial Limb Repair & Servicing Lagos | Orthoroyal",
    description:
      "Socket adjustments, servicing and priority repairs for prosthetic legs, arms and hands at our clinic in Odi-Olowo, Lagos.",
  },
  "/services/components": {
    title: "Prosthetic Knees, Feet & Bionic Hands Lagos | Orthoroyal",
    description:
      "Microprocessor knees, bionic hands, sport feet and carbon-fibre parts, chosen with you and fitted by a prosthetist in Lagos.",
  },
  "/services/rehabilitation": {
    title: "Gait Training & Prosthetic Rehab Lagos | Orthoroyal",
    description:
      "Gait training, physiotherapy and everyday coaching in Lagos, so you learn to walk, adapt and trust your prosthetic limb or brace.",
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

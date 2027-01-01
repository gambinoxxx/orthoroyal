// Visitor tracking. Stays off until an ID is set at build time:
//   REACT_APP_GA_ID=G-XXXXXXX   REACT_APP_META_PIXEL_ID=1234567890
const GA_ID = process.env.REACT_APP_GA_ID;
const PIXEL_ID = process.env.REACT_APP_META_PIXEL_ID;

const addScript = (src) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

// Only the contact method is sent, never anything a visitor typed.
export const trackLead = (method) => {
  if (window.gtag) window.gtag("event", "generate_lead", { method });
  if (window.fbq) window.fbq("track", method === "form" ? "Lead" : "Contact");
};

const load = () => {
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }
  if (PIXEL_ID) {
    const fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = window._fbq = fbq;
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
};

export const initAnalytics = () => {
  if (!GA_ID && !PIXEL_ID) return;
  // Wait for the page to finish loading so tracking never slows it down.
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    if (link.href.startsWith("tel:")) trackLead("phone");
    else if (link.href.startsWith("mailto:")) trackLead("email");
    else if (link.href.startsWith("https://wa.me/")) trackLead("whatsapp");
  });
};

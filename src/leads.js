// Sends contact-form enquiries to the Growlinkz portal, with where the visitor came from.
const LEADS_URL = "https://www.growlinkz.com/api/leads/glk_nlQpYUJjYHNqhyVYQQK5R1NKQIYZOy10";
const STORE_KEY = "ob_visit";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

let visit = {};

// Call once on page load. Keeps the details of the first page for the whole visit.
export const rememberVisit = () => {
  try {
    const saved = sessionStorage.getItem(STORE_KEY);
    if (saved) {
      visit = JSON.parse(saved);
      return;
    }
  } catch { /* storage blocked: fall through and use this page */ }

  const params = new URLSearchParams(window.location.search);
  visit = { landing: window.location.pathname };
  UTM_KEYS.forEach((key) => {
    if (params.get(key)) visit[key] = params.get(key);
  });
  if (params.get("glref")) visit.ref = params.get("glref");
  if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
    visit.referrer = document.referrer;
  }
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(visit));
  } catch { /* storage blocked */ }
};

export const newLeadId = () =>
  window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

// Resolves to { ok: true } or { ok: false, message }. Rejects if the request fails.
export const sendLead = async (fields) => {
  const response = await fetch(LEADS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...visit, page: window.location.pathname, ...fields }),
  });
  return response.json();
};

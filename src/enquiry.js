// Delivers an enquiry. There is no backend: it is saved in Growlinkz and emailed to
// the clinic at the same time, so one still arrives if the other is down.
import emailjs from "emailjs-com";
import { newLeadId, sendLead } from "./leads";
import { WHATSAPP_NUMBER } from "./site";

const TIMEOUT = 10000;
const withTimeout = (promise) => {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timed out")), TIMEOUT);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

// A WhatsApp chat with the clinic, with the visitor's details already typed in.
export const whatsappLink = ({ name, phone, need, message }) => {
  const lines = [
    "Hello Orthoroyal, I would like to book a consultation.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `I need help with: ${need}`,
  ];
  if (message) lines.push(`Message: ${message}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
};

export { newLeadId };

// Resolves to "" when it got through, or to a message for the visitor.
export const deliver = async ({ id, name, phone, need, message, gotcha }) => {
  const [lead, copy] = await Promise.allSettled([
    withTimeout(sendLead({ id, name, phone, interest: need, message: message || undefined, _gotcha: gotcha })),
    // Spam bots fill in _gotcha; never email those to the clinic.
    gotcha
      ? Promise.reject(new Error("spam"))
      : withTimeout(
          emailjs.send(
            "service_k80xoyk",
            "template_q6z4pl4",
            { username: name, email: "", subject: need, message: `${message || "No message"}\n\nPhone: ${phone}` },
            "yV95_dZd7WA5uN3f7",
          ),
        ),
  ]);
  const saved = lead.status === "fulfilled" && lead.value.ok;
  const emailed = copy.status === "fulfilled";
  // Log the reason only, never what the visitor typed.
  if (!saved) console.error("Growlinkz lead not saved:", lead.reason?.message || lead.value?.message);
  if (!emailed && !gotcha) console.error("Clinic email not sent:", copy.reason?.text || copy.reason?.message || "no response");
  return saved || emailed ? "" : lead.value?.message || "Sorry, your request did not send.";
};

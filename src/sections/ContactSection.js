import React, { useRef, useState } from "react";
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK } from "../site";
import { trackLead } from "../analytics";
import { deliver, newLeadId, whatsappLink } from "../enquiry";

const NEEDS = ["First prosthesis", "Repair", "New component", "Knee support", "Rehabilitation"];

// `choose`: which of NEEDS is picked to begin with.
const ContactSection = ({ choose = 0 }) => {
  const nameBox = useRef(null);
  const telBox = useRef(null);
  const leadId = useRef(null); // kept until saved, so a resend is not a second lead
  const [need, setNeed] = useState(choose);
  const [problem, setProblem] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [link, setLink] = useState(WHATSAPP_LINK);

  const enquire = async (form, openWhatsApp) => {
    const read = (key) => form.elements[key].value.trim();
    const details = { name: read("name"), phone: read("tel"), message: read("msg"), need: NEEDS[need] };
    const gotcha = form.elements._gotcha.value;
    setFailed(false);
    setSent(false);
    if (details.name.length < 2) {
      setProblem("Please enter your full name.");
      nameBox.current.focus();
      return;
    }
    if (details.phone.replace(/\D/g, "").length < 10) {
      setProblem("Please enter a phone or WhatsApp number with at least 10 digits.");
      telBox.current.focus();
      return;
    }
    setProblem("");
    setBusy(true);

    const chat = whatsappLink(details);
    setLink(chat);
    // Straight from the press, or the browser blocks the new window.
    if (openWhatsApp) window.open(chat, "_blank", "noopener");

    leadId.current = leadId.current || newLeadId();
    const error = await deliver({ ...details, id: leadId.current, gotcha });
    setBusy(false);
    if (error) {
      setProblem(error);
      setFailed(true);
      return;
    }
    if (!gotcha) trackLead("form");
    leadId.current = null;
    form.reset();
    setSent(true);
  };

  return (
    <section id="contact" style={{ background: "#ffffff", padding: "clamp(72px, 8.5vw, 124px) 24px" }}>
      <div
        className="ob-wrap ob-card-box"
        style={{
          background: "#060a33",
          color: "#ffffff",
          borderRadius: "36px",
          padding: "68px",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg
          className="ob-wide"
          aria-hidden="true"
          width="420"
          height="420"
          viewBox="0 0 420 420"
          fill="none"
          stroke="#d9bc45"
          style={{ position: "absolute", right: "-130px", top: "-190px", opacity: ".45" }}
        >
          <circle cx="210" cy="210" r="208" />
          <circle cx="210" cy="210" r="150" />
        </svg>
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "48px 72px",
            alignItems: "start",
          }}
        >
          <div>
            <h2 className="ob-h2">
              Ready to take <span className="ob-em ob-em--gold">the first step?</span>
            </h2>
            <p style={{ margin: "20px 0 30px", color: "#c9d0ee", fontSize: "18px", maxWidth: "27em" }}>
              Send us your details or chat on WhatsApp. We usually reply within one business day.
            </p>
            <a className="ob-pill ob-pill--gold" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              >
                <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .800a4 4 0 0 1-2.3-2.3l.800-1-1-2z" />
              </svg>
              Chat on WhatsApp
            </a>
            <dl
              style={{
                margin: "40px 0 0",
                display: "grid",
                gridTemplateColumns: "minmax(70px, auto) minmax(0, 1fr)",
                gap: "16px 24px",
              }}
            >
              <dt style={{ color: "#ecd268", fontWeight: "700" }}>Call</dt>
              <dd style={{ margin: "0" }}>
                <a className="ob-nav" href={PHONE_LINK} style={{ color: "#ffffff" }}>
                  {PHONE_DISPLAY}
                </a>
              </dd>
              <dt style={{ color: "#ecd268", fontWeight: "700" }}>Email</dt>
              <dd style={{ margin: "0" }}>
                <a className="ob-nav" href={`mailto:${EMAIL}`} style={{ color: "#ffffff" }}>
                  {EMAIL}
                </a>
              </dd>
              <dt style={{ color: "#ecd268", fontWeight: "700" }}>Visit</dt>
              <dd style={{ margin: "0" }}>9 Ibiteye Street, off Adeshiyan Street, Odi-Olowo, Lagos 100001</dd>
              <dt style={{ color: "#ecd268", fontWeight: "700" }}>Open</dt>
              <dd style={{ margin: "0" }}>
                Monday to Friday, 8am to 5pm
                <br />
                Saturday, 9am to 1pm
              </dd>
            </dl>
          </div>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              enquire(e.currentTarget, true);
            }}
            style={{
              background: "#ffffff",
              color: "#0b0d2b",
              borderRadius: "26px",
              padding: "clamp(24px, 3vw, 40px)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h3 style={{ margin: "0", font: "600 30px/1.2 'Playfair Display', Georgia, serif" }}>Book a consultation</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
                gap: "20px 16px",
              }}
            >
              <div>
                <label htmlFor="f-name" style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "7px" }}>
                  Full name
                </label>
                <input
                  ref={nameBox}
                  id="f-name"
                  name="name"
                  type="text"
                  required
                  aria-describedby="f-err"
                  autoComplete="name"
                  style={{
                    width: "100%",
                    height: "54px",
                    boxSizing: "border-box",
                    border: "1px solid #7a82a6",
                    borderRadius: "12px",
                    padding: "0 16px",
                    font: "500 16px Manrope, system-ui, sans-serif",
                    background: "#ffffff",
                    color: "#0b0d2b",
                  }}
                />
              </div>
              <div>
                <label htmlFor="f-tel" style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "7px" }}>
                  Phone or WhatsApp
                </label>
                <input
                  ref={telBox}
                  id="f-tel"
                  name="tel"
                  type="tel"
                  inputMode="tel"
                  required
                  aria-describedby="f-err"
                  autoComplete="tel"
                  style={{
                    width: "100%",
                    height: "54px",
                    boxSizing: "border-box",
                    border: "1px solid #7a82a6",
                    borderRadius: "12px",
                    padding: "0 16px",
                    font: "500 16px Manrope, system-ui, sans-serif",
                    background: "#ffffff",
                    color: "#0b0d2b",
                  }}
                />
              </div>
            </div>
            <div role="group" aria-label="I need help with">
              <p style={{ margin: "0 0 9px", fontWeight: "700", fontSize: "15px" }}>I need help with</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {NEEDS.map((text, i) => (
                  <button
                    key={text}
                    type="button"
                    onClick={() => setNeed(i)}
                    aria-pressed={i === need}
                    style={{
                      minHeight: "46px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      border: "1px solid #7a82a6",
                      font: "700 15px Manrope, system-ui, sans-serif",
                      cursor: "pointer",
                      background: i === need ? "#060a33" : "#ffffff",
                      color: i === need ? "#ffffff" : "#0b0d2b",
                    }}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="f-msg" style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "7px" }}>
                Message
              </label>
              <textarea
                id="f-msg"
                name="msg"
                placeholder="Tell us a little about what you need"
                rows="4"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: "1px solid #7a82a6",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  font: "500 16px/1.5 Manrope, system-ui, sans-serif",
                  resize: "vertical",
                  color: "#0b0d2b",
                }}
              ></textarea>
            </div>
            <input
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px" }}
            />
            <p
              id="f-err"
              role="alert"
              style={{ margin: "0", fontWeight: "700", fontSize: "16px", color: "#a8071a", display: problem ? "block" : "none" }}
            >
              {problem}
              {failed && (
                <>
                  {" "}
                  You can still{" "}
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>{" "}
                  or call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>.
                </>
              )}
            </p>
            <button
              className="ob-pill ob-pill--ink"
              type="submit"
              aria-busy={busy}
              disabled={busy}
              style={{ minHeight: "62px", fontSize: "17px", border: "0", cursor: "pointer", gap: "12px" }}
            >
              {busy ? (
                <>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      width: "44px",
                      height: "44px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      className="ob-load"
                      width="44"
                      height="44"
                      viewBox="0 0 44 44"
                      fill="none"
                      style={{ position: "absolute", inset: "0" }}
                    >
                      <circle cx="22" cy="22" r="20" stroke="#3b4170" strokeWidth="2.5" />
                      <path d="M22 2a20 20 0 0 1 20 20" stroke="#d9bc45" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                    <img src="/img/mark-white-220.webp" alt="" style={{ height: "27px", width: "auto" }} />
                  </span>
                  <span>Sending your request</span>
                </>
              ) : (
                <>
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .800a4 4 0 0 1-2.3-2.3l.800-1-1-2z" />
                  </svg>
                  <span>Send on WhatsApp</span>
                </>
              )}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={(e) => enquire(e.currentTarget.form, false)}
              style={{
                minHeight: "48px",
                border: "0",
                background: "transparent",
                color: "#0a0af0",
                font: "700 16px Manrope, system-ui, sans-serif",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                cursor: "pointer",
              }}
            >
              Send without WhatsApp
            </button>
            {sent && (
              <div
                role="status"
                style={{
                  background: "#f0f4ff",
                  borderRadius: "16px",
                  padding: "18px 20px",
                  fontSize: "16px",
                  lineHeight: "1.55",
                }}
              >
                <p style={{ margin: "0 0 10px", fontWeight: "700", color: "#0b0d2b" }}>Thank you. We have your request.</p>
                <p style={{ margin: "0", color: "#454b66" }}>
                  We will be in touch soon. For the fastest reply, press send in WhatsApp too.{" "}
                  <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: "#0a0af0", fontWeight: "700" }}>
                    Open WhatsApp
                  </a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

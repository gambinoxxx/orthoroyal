import React, { useState, useRef } from "react";
import InnerHeaderBanner from "../components/InnerHeaderBanner";
import InnerHeader from "../components/InnerHeader";
import Footer from "../components/Footer";
import emailjs from "emailjs-com";
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, SOCIALS, WHATSAPP_LINK } from "../site";
import { trackLead } from "../analytics";
import { newLeadId, sendLead } from "../leads";

const contactHeader = "/img/contact-header-1200.webp";

const contactTiles = [
  {
    icon: "bi-geo-alt",
    label: "Our Location",
    lines: ["#9 Ibiteye St, Off Adeshiyan St,", "Odi-olowo, Lagos — 100001"],
  },
  {
    icon: "bi-envelope",
    label: "Email Us",
    lines: [EMAIL],
    link: `mailto:${EMAIL}`,
  },
  {
    icon: "bi-telephone",
    label: "Call Us",
    lines: [PHONE_DISPLAY],
    link: PHONE_LINK,
  },
  {
    icon: "bi-whatsapp",
    label: "WhatsApp",
    lines: ["Chat with us"],
    link: WHATSAPP_LINK,
  },
  {
    icon: "bi-clock",
    label: "Working Hours",
    lines: ["Mon – Fri: 8:00 AM – 5:00 PM", "Sat: 9:00 AM – 1:00 PM"],
  },
];

const SEND_ERROR = "Sorry, your message did not send.";
const SEND_TIMEOUT = 10000;
const withTimeout = (promise) => {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timed out")), SEND_TIMEOUT);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

const EMPTY_FORM = { username: "", email: "", phone: "", subject: "", message: "" };

const Contact = () => {
  const form = useRef();
  const leadId = useRef(null); // kept until saved, so a resend is not a second lead
  const [inputFields, setInputFields] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState(""); // message shown when sending fails
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const { username, email, phone, subject, message } = inputFields;

  const validateValues = (inputValues) => {
    let errs = {};
    if (inputValues.username.length < 2) errs.username = "Name must be at least 2 characters";
    if (inputValues.email.trim() && !/^\S+@\S+\.\S+$/.test(inputValues.email.trim())) errs.email = "Please enter a valid email address";
    if (inputValues.phone.replace(/\D/g, "").length < 10) errs.phone = "Please enter a phone number with at least 10 digits";
    if (inputValues.subject.length < 5)  errs.subject  = "Subject must be at least 5 characters";
    if (inputValues.message.length < 10) errs.message  = "Message must be at least 10 characters";
    return errs;
  };

  const handleChange = (event) => {
    setInputFields({ ...inputFields, [event.target.name]: event.target.value });
    if (errors[event.target.name]) {
      setErrors({ ...errors, [event.target.name]: null });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateValues(inputFields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSending(true);
    setFailed("");

    const gotcha = form.current.elements._gotcha.value;
    leadId.current = leadId.current || newLeadId();

    const contactEmail = email.trim();

    // Sent side by side, so the clinic still hears about it if Growlinkz is down.
    const [lead, copy] = await Promise.allSettled([
      withTimeout(
        sendLead({
          id: leadId.current,
          name: username.trim(),
          phone: phone.trim(),
          email: contactEmail || undefined,
          interest: subject.trim(),
          message: message.trim(),
          _gotcha: gotcha,
        })
      ),
      // Spam bots fill in _gotcha; never email those to the clinic.
      gotcha
        ? Promise.reject(new Error("spam"))
        : withTimeout(
            emailjs.send(
              "service_k80xoyk",
              "template_q6z4pl4",
              {
                username,
                email: contactEmail,
                subject,
                message: `${message}\n\nPhone: ${phone}\nEmail: ${contactEmail || "not given"}`,
              },
              "yV95_dZd7WA5uN3f7"
            )
          ),
    ]);
    setSending(false);

    const leadSaved = lead.status === "fulfilled" && lead.value.ok;
    const emailSent = copy.status === "fulfilled";
    // Log the reason only, never what the visitor typed.
    if (!leadSaved) console.error("Growlinkz lead not saved:", lead.reason?.message || lead.value?.message);
    if (!emailSent && !gotcha) console.error("Clinic email not sent:", copy.reason?.text || copy.reason?.message || "no response");

    if (!leadSaved && !emailSent) {
      setFailed(lead.value?.message || SEND_ERROR);
      return;
    }

    if (!gotcha) trackLead("form");
    leadId.current = null;
    setInputFields(EMPTY_FORM);
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const fieldClass = (name) =>
    `ob-contact-field${errors[name] ? " ob-contact-field--error" : ""}`;

  return (
    <>
      <InnerHeader />
      <InnerHeaderBanner name="Contact Us" img={contactHeader} />

      <main id="main">
        <section id="ob-contact" className="ob-contact">

          <div className="ob-contact-container">

            {/* ── PAGE HEADER ── */}
            <div className="ob-contact-page-header">
              <div className="ob-contact-eyebrow">
                <span className="ob-contact-eyebrow-dot"></span>
                Reach Out
              </div>
              <h1 className="ob-contact-page-heading">
                Let's Start a<br /><em>Conversation</em>
              </h1>
              <p className="ob-contact-page-sub">
                Have a question, want to book a consultation, or need support?
                Our team is ready to help — typically within one business day.
              </p>
            </div>

            {/* ── INFO TILES ROW ── */}
            <div className="ob-contact-tiles-row">
              {contactTiles.map((tile, i) => (
                <div className="ob-contact-tile" key={i}>
                  <div className="ob-contact-tile-icon">
                    <i className={`bi ${tile.icon}`}></i>
                  </div>
                  <span className="ob-contact-tile-label">{tile.label}</span>
                  {tile.link ? (
                    <a href={tile.link} className="ob-contact-tile-link">{tile.lines[0]}</a>
                  ) : (
                    tile.lines.map((line, j) => (
                      <span className="ob-contact-tile-text" key={j}>{line}</span>
                    ))
                  )}
                </div>
              ))}
            </div>

            {/* ── FORM CARD ── */}
            <div className="ob-contact-card">

              {/* Left aside */}
              <div className="ob-contact-card-aside">
                <div>
                  <h2 className="ob-contact-aside-heading">
                    We'd love to<br /><em>hear from you.</em>
                  </h2>
                  <p className="ob-contact-aside-sub">
                    Whether you're seeking a first consultation or returning
                    for ongoing support, we're here every step of the way.
                  </p>
                </div>

                <div className="ob-contact-aside-stats">
                  <div>
                    <span className="ob-contact-aside-stat-num">300<em>+</em></span>
                    <span className="ob-contact-aside-stat-label">Lives Transformed</span>
                  </div>
                  <div className="ob-contact-aside-divider"></div>
                  <div>
                    <span className="ob-contact-aside-stat-num">15<em>+</em></span>
                    <span className="ob-contact-aside-stat-label">Years Experience</span>
                  </div>
                  <div className="ob-contact-aside-divider"></div>
                  <div>
                    <span className="ob-contact-aside-stat-num">1<em>day</em></span>
                    <span className="ob-contact-aside-stat-label">Response Time</span>
                  </div>
                </div>

                <div className="ob-contact-aside-socials">
                  {SOCIALS.map(({ label, icon, href }) => (
                    <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="ob-contact-aside-social">
                      <i className={`bi ${icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>

              {/* Right: form */}
              <div className="ob-contact-form-wrap">
                <h3 className="ob-contact-form-heading">Send a Message</h3>
                <p className="ob-contact-form-sub">Fill in the details below and we'll get back to you shortly.</p>

                <form ref={form} className="ob-contact-form" onSubmit={handleSubmit} noValidate>

                  <div className="ob-contact-row">
                    <div className={fieldClass("username")}>
                      <input
                        type="text"
                        name="username"
                        id="ob-username"
                        value={username}
                        onChange={handleChange}
                        autoComplete="name"
                        placeholder=" "
                      />
                      <label htmlFor="ob-username">Full Name</label>
                      <span className="ob-contact-field-bar"></span>
                      {errors.username && <small className="ob-contact-error">{errors.username}</small>}
                    </div>

                    <div className={fieldClass("email")}>
                      <input
                        type="email"
                        name="email"
                        id="ob-email"
                        value={email}
                        onChange={handleChange}
                        autoComplete="email"
                        placeholder=" "
                      />
                      <label htmlFor="ob-email">Email Address (optional)</label>
                      <span className="ob-contact-field-bar"></span>
                      {errors.email && <small className="ob-contact-error">{errors.email}</small>}
                    </div>
                  </div>

                  <div className="ob-contact-row">
                  <div className={fieldClass("phone")}>
                    <input
                      type="tel"
                      name="phone"
                      id="ob-phone"
                      value={phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      placeholder=" "
                    />
                    <label htmlFor="ob-phone">Phone Number</label>
                    <span className="ob-contact-field-bar"></span>
                    {errors.phone && <small className="ob-contact-error">{errors.phone}</small>}
                  </div>

                  <div className={fieldClass("subject")}>
                    <input
                      type="text"
                      name="subject"
                      id="ob-subject"
                      value={subject}
                      onChange={handleChange}
                      placeholder=" "
                    />
                    <label htmlFor="ob-subject">Subject</label>
                    <span className="ob-contact-field-bar"></span>
                    {errors.subject && <small className="ob-contact-error">{errors.subject}</small>}
                  </div>
                  </div>

                  <div className={`${fieldClass("message")} ob-contact-field--textarea`}>
                    <textarea
                      name="message"
                      id="ob-message"
                      rows="5"
                      value={message}
                      onChange={handleChange}
                      placeholder=" "
                    ></textarea>
                    <label htmlFor="ob-message">Your Message</label>
                    <span className="ob-contact-field-bar"></span>
                    {errors.message && <small className="ob-contact-error">{errors.message}</small>}
                  </div>

                  <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />

                  {sent && (
                    <div className="ob-contact-success" role="status">
                      <i className="bi bi-check-circle-fill"></i>
                      <span>Thank you. We'll be in touch soon.</span>
                    </div>
                  )}

                  {failed && (
                    <div className="ob-contact-failure" role="alert">
                      <span>
                        {failed} You can also{" "}
                        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp us</a> or call{" "}
                        <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`ob-contact-submit${sending ? " ob-contact-submit--sending" : ""}`}
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <span className="ob-contact-spinner"></span>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </>
                    )}
                  </button>

                </form>
              </div>

            </div>
          </div>

          {/* Ghost watermark */}
          <div className="ob-contact-geo" aria-hidden="true">TALK</div>

        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;

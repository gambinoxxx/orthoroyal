import React from "react";
import { WHATSAPP_LINK } from "../site";

const WhatsAppButton = () => (
  <a href={WHATSAPP_LINK} className="ob-whatsapp" target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
    <i className="bi bi-whatsapp"></i>
  </a>
);

export default WhatsAppButton;

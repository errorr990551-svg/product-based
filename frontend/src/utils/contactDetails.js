// Phone numbers are shown only after a visitor has sent a form. They are stored encoded
// (Base64), so they cannot be read in the public HTML or JavaScript files.
const ENCODED = {
  sales: "KzkxLTk5MTA2OTM4NjY=",
  service: "KzkxLTk3NzkwODU5ODc=",
  landline: "MDExLTQ2MjU0NjAz",
};

const WHATSAPP_TEXT = "Hello IOTAFLOW, I have just sent a form on your website.";

// -> { text: number as shown on the page, href: link that dials it }
export const getPhone = (name) => {
  const text = window.atob(ENCODED[name]);
  return { text, href: `tel:${text.replace(/-/g, "")}` };
};

export const getWhatsAppLink = () =>
  `https://wa.me/${getPhone("sales").text.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

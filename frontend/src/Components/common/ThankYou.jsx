import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import trackEvent from "../../utils/trackEvent";
import { getWhatsAppLink } from "../../utils/contactDetails";
import PhoneLink from "./PhoneLink";

// Replaces a form after it was sent. Stays until the visitor closes it.
// This is the only place that offers WhatsApp: phone and WhatsApp are never shown before a form was sent.
const ThankYou = ({
  formName,
  name = "",
  text = "Our team will get back to you shortly.",
  buttonText = "Close",
  onClose,
  dark = false,
}) => {
  const ref = useRef(null);

  // The form was longer than this message, so bring it into view and announce it
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "center" });
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} role="status" className="thank-you tw-text-center tw-py-6 tw-outline-none">
      <div className="tw-mx-auto tw-mb-4 tw-flex tw-h-16 tw-w-16 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#ffd700]">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h2 className={`tw-text-2xl md:tw-text-3xl tw-font-bold tw-mb-2 tw-break-words ${dark ? "tw-text-white" : "tw-text-black"}`}>
        Thank you{name.trim() ? `, ${name.trim()}` : ""}!
      </h2>
      <p className={`tw-text-base md:tw-text-lg tw-mb-6 ${dark ? "tw-text-gray-300" : "tw-text-gray-600"}`}>{text}</p>
      <div className="tw-mx-auto tw-flex tw-max-w-xs tw-flex-col tw-gap-3">
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { link_location: "thank_you", form_name: formName })}
          className="tw-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-lg tw-bg-[#ffd700] tw-px-4 tw-py-3 tw-font-bold tw-text-black tw-no-underline"
        >
          <FaWhatsapp size={22} aria-hidden="true" /> Continue on WhatsApp
        </a>
        <PhoneLink
          place="thank_you"
          label="Call "
          className={`tw-rounded-lg tw-border tw-border-solid tw-px-4 tw-py-3 tw-font-bold tw-no-underline ${dark ? "tw-border-gray-400 tw-text-white" : "tw-border-gray-300 tw-text-black"}`}
        />
        <button
          type="button"
          onClick={onClose}
          className={`tw-border-0 tw-bg-transparent tw-px-4 tw-py-2 tw-underline ${dark ? "tw-text-gray-300" : "tw-text-gray-600"}`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

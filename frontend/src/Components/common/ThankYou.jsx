import { useEffect, useRef } from "react";

// Replaces a form after it was sent. Stays until the visitor closes it.
const ThankYou = ({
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
      <button
        type="button"
        onClick={onClose}
        className="tw-rounded-lg tw-border-0 tw-bg-[#ffd700] tw-px-10 tw-py-3 tw-font-bold tw-text-black"
      >
        {buttonText}
      </button>
    </div>
  );
};

export default ThankYou;

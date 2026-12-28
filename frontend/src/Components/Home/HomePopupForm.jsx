import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import api from "../../services/api";
import { isTyping, usePopup } from "../../context/PopupContext";
import trackEvent from "../../utils/trackEvent";
import { cleanPhone, isValidPhone, PHONE_ERROR } from "../../utils/phone";
import { formErrorText } from "../../utils/formError";
import useScrollLock from "../../utils/useScrollLock";
import ThankYou from "../common/ThankYou";

const EMPTY_FORM = { name: "", email: "", phone: "", location: "", company: "", message: "" };

const inputClass = "tw-w-full tw-rounded-lg tw-border tw-px-4 tw-py-2.5 md:tw-py-3";
// On phones Location and Company share a row, so the whole form fits on the screen
const wideClass = `${inputClass} tw-col-span-2 md:tw-col-span-1`;

const HomePopupForm = ({ isOpen, onClose, purpose }) => {
  const { revealContactDetails, markSubmitted } = usePopup();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [sentName, setSentName] = useState(null); // null until the form was sent
  const [error, setError] = useState("");
  const wasTyping = useRef(false);
  const isReveal = purpose === "reveal_contact";

  useScrollLock(isOpen);

  const close = () => {
    onClose();
    setSentName(null);
    setError("");
  };

  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === "phone" ? cleanPhone(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isValidPhone(formData.phone)) {
      setError(PHONE_ERROR);
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/contact", formData);
      if (!data?.success) {
        setError(data?.message || "Failed to send message. Please try again.");
        return;
      }
      trackEvent("generate_lead", { form_name: "popup", popup_purpose: purpose });
      markSubmitted();
      if (isReveal) revealContactDetails();
      setSentName(formData.name);
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("Submission error:", err);
      setError(formErrorText(err));
    } finally {
      setLoading(false);
    }
  };

  const popupContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry form"
      className="tw-fixed tw-inset-0 tw-z-[9999] tw-flex tw-bg-black/70 tw-p-3 md:tw-p-4 tw-overflow-y-auto tw-overscroll-contain"
      // A tap outside closes the popup, unless it only puts the phone keyboard away
      onPointerDown={() => {
        wasTyping.current = isTyping();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !wasTyping.current) close();
      }}
    >
      {/* m-auto centres the card, but keeps its top reachable when it is taller than the screen */}
      <div className="tw-relative tw-m-auto tw-w-full tw-max-w-3xl tw-bg-white tw-rounded-xl tw-p-4 md:tw-p-12 tw-shadow-2xl">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="tw-absolute tw-right-1 tw-top-1 md:tw-right-3 md:tw-top-3 tw-flex tw-h-11 tw-w-11 tw-items-center tw-justify-center tw-border-0 tw-bg-transparent tw-p-0 tw-leading-none tw-text-gray-500 hover:tw-text-black tw-text-3xl"
        >
          &times;
        </button>

        {sentName !== null ? (
          <ThankYou
            formName="popup"
            name={sentName}
            text={
              isReveal
                ? "Our team will get back to you shortly. Our contact details are now shown on the website."
                : undefined
            }
            onClose={close}
          />
        ) : (
          <>
            <div className="tw-mb-3 md:tw-mb-8 tw-pr-10">
              <h2 className="tw-text-xl md:tw-text-4xl tw-font-bold tw-text-black tw-mb-1 md:tw-mb-2">
                {isReveal ? "Fill details to get email & phone number" : "Drop in your details below"}
              </h2>
              <p className="tw-text-gray-600 tw-text-sm md:tw-text-lg tw-mb-0">
                {isReveal ? "Please fill the form to reveal our contact details." : "Let our experts take over from here!"}
              </p>
            </div>

            <form className="tw-space-y-2.5 md:tw-space-y-6" onSubmit={handleSubmit}>
              <div className="tw-grid tw-grid-cols-2 tw-gap-2.5 md:tw-gap-6">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  aria-label="Name"
                  autoComplete="name"
                  required
                  className={wideClass}
                />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  aria-label="Email"
                  autoComplete="email"
                  required
                  className={wideClass}
                />
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  autoComplete="tel"
                  required
                  className={wideClass}
                />
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Location"
                  aria-label="Location"
                  autoComplete="address-level2"
                  className={inputClass}
                />
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company"
                  aria-label="Company"
                  autoComplete="organization"
                  className={inputClass}
                />
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                aria-label="Message"
                required
                className={`${inputClass} tw-block tw-h-20 md:tw-h-32`}
              />

              {/* Next to the button, so it is seen where the visitor just tapped */}
              {error && (
                <div role="alert" className="tw-p-3 tw-bg-red-50 tw-text-red-600 tw-rounded-lg tw-text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="tw-w-full tw-rounded-lg tw-border-0 tw-bg-[#ffd700] tw-py-3 md:tw-py-4 tw-font-bold tw-text-black"
              >
                {loading ? "Sending..." : "SEND MESSAGE"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(popupContent, document.body);
};

export default HomePopupForm;

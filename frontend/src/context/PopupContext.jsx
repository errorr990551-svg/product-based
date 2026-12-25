import React, { createContext, useContext, useState, useEffect } from "react";

const PopupContext = createContext();

// Storage throws when site data is blocked; the popup must still work then
const readFlag = (getStorage, key) => {
  try {
    return getStorage().getItem(key) === "true";
  } catch {
    return false;
  }
};

const saveFlag = (getStorage, key) => {
  try {
    getStorage().setItem(key, "true");
  } catch {
    // storage blocked: remembered until the page is reloaded
  }
};

const local = () => window.localStorage;
const session = () => window.sessionStorage;

export const isTyping = () => Boolean(document.activeElement?.matches("input, textarea, select"));

// Filling in a form on the page, or using the phone menu
const isBusy = () =>
  isTyping() ||
  Boolean(document.querySelector(".nav-menu.open")) ||
  [...document.querySelectorAll("form input, form textarea")].some((field) => field.value);

export const PopupProvider = ({ children }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupPurpose, setPopupPurpose] = useState("default");
  const [contactDetailsRevealed, setContactDetailsRevealed] = useState(() =>
    readFlag(local, "contactDetailsRevealed")
  );
  const [submitted, setSubmitted] = useState(() => readFlag(session, "enquirySubmitted"));

  // The enquiry popup is the main lead source: it opens by itself on every page,
  // until the visitor has sent a form. Never on top of someone who is busy: it waits.
  const autoOpen = !contactDetailsRevealed && !submitted && !isPopupOpen;
  const [autoOpened, setAutoOpened] = useState(false);
  useEffect(() => {
    if (!autoOpen || autoOpened || window.__PRERENDER__) return undefined;
    const timer = setInterval(() => {
      if (isBusy()) return;
      setAutoOpened(true);
      setPopupPurpose("default");
      setIsPopupOpen(true);
    }, 1500);
    return () => clearInterval(timer);
  }, [autoOpen, autoOpened]);

  const openPopup = (purpose = "default") => {
    setAutoOpened(true);
    setPopupPurpose(purpose);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  // Call after any form was sent: stops the automatic popup for the rest of the visit
  const markSubmitted = () => {
    saveFlag(session, "enquirySubmitted");
    setSubmitted(true);
  };

  const revealContactDetails = () => {
    saveFlag(local, "contactDetailsRevealed");
    setContactDetailsRevealed(true);
  };

  return (
    <PopupContext.Provider
      value={{
        isPopupOpen,
        openPopup,
        closePopup,
        popupPurpose,
        contactDetailsRevealed,
        revealContactDetails,
        markSubmitted,
      }}
    >
      {children}
    </PopupContext.Provider>
  );
};

export const usePopup = () => useContext(PopupContext);

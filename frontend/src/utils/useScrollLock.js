import { useLayoutEffect } from "react";

// Hold the page still while a popup or the phone menu is open.
// iPhones ignore "overflow: hidden" on the page, so the body itself is pinned to the
// screen and keeps showing the same spot (the sticky menu bar stays in place too).
let locks = 0;
let savedY = 0;
let savedPath = "";

const lock = () => {
  const { body, documentElement: html } = document;
  savedY = window.scrollY;
  savedPath = window.location.pathname;
  const scrollbar = window.innerWidth - html.clientWidth;
  html.style.overflow = "hidden";
  Object.assign(body.style, {
    position: "fixed",
    inset: "0",
    overflow: "hidden",
    paddingRight: scrollbar > 0 ? `${scrollbar}px` : "",
  });
  body.scrollTop = savedY;
};

const unlock = () => {
  const { body, documentElement: html } = document;
  html.style.overflow = "";
  Object.assign(body.style, { position: "", inset: "", overflow: "", paddingRight: "" });
  // A menu link closes the menu and opens another page: that one starts at the top
  const top = window.location.pathname === savedPath ? savedY : 0;
  window.scrollTo({ top, left: 0, behavior: "instant" });
};

// Layout effect: the page must be released before App's ScrollHandler scrolls it.
const useScrollLock = (active) => {
  useLayoutEffect(() => {
    if (!active) return undefined;
    if (locks++ === 0) lock();
    return () => {
      if (--locks === 0) unlock();
    };
  }, [active]);
};

export default useScrollLock;

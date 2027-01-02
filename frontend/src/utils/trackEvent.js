// Sends a Google Analytics (GA4) event after a form is submitted successfully.
// window.gtag is defined in public/index.html; events queue until the GA script loads.
// "generate_lead" means a customer enquiry only. Job applications and complaints
// use their own events ("job_application", "complaint_submit").
// Never pass personal details (name, phone, email) here.
export default function trackEvent(eventName, params = {}) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", eventName, { page_path: window.location.pathname, ...params });
    }
  } catch (e) {
    // tracking must never break a form
  }
}

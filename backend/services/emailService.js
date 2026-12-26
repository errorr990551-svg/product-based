import { Resend } from "resend";

const getResendInstance = (apiKey) => {
  const key = apiKey || (typeof process !== "undefined" ? process.env?.RESEND_API_KEY : undefined);
  if (!key) {
    throw new Error("RESEND_API_KEY is not defined. Please set RESEND_API_KEY in environment variables or Cloudflare secrets.");
  }
  return new Resend(key);
};

// Resend refuses the whole email if the reply address is malformed, so a typo in
// a form must only cost us the reply address, never the enquiry itself.
const EMAIL = /^[\w+%'-]+(\.[\w+%'-]+)*@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i;

// replyTo and subject take the visitor's plain text, not the HTML-escaped values.
export const sendMail = async ({ to, cc, replyTo, subject, html, attachments = [] }, apiKey) => {
  try {
    const resend = getResendInstance(apiKey);
    const payload = {
      from: "IOTAFLOW Website <no-reply@inquiry.errorr.in>",
      to: Array.isArray(to) ? to : [to],
      cc: cc
        ? Array.isArray(cc)
          ? cc
          : [cc]
        : undefined,
      // Several websites send from this address: say which one this is.
      subject: `IOTAFLOW | ${subject}`.replace(/\s+/g, " ").trim(),
      html,
    };

    const replyAddress = typeof replyTo === "string" ? replyTo.trim() : "";
    if (replyAddress.length <= 254 && EMAIL.test(replyAddress)) payload.replyTo = replyAddress;

    if (attachments && attachments.length > 0) {
      payload.attachments = attachments.map((file) => ({
        filename: file.filename,
        content: file.content,
      }));
    }

    const response = await resend.emails.send(payload);
    console.log("Resend API response:", JSON.stringify(response));

    if (response.error) {
      console.error("Resend API Error:", response.error);
      throw new Error(`Resend Delivery Error: ${response.error.message || JSON.stringify(response.error)}`);
    }

    return response.data;
  } catch (error) {
    console.error("RESEND ERROR in sendMail:", error);
    throw error;
  }
};


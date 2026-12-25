// Clean a typed, pasted or autofilled phone number.
// Indian numbers ("+91 99106 93866", "099106 93866") become the 10 digits the sales team dials.
// Numbers with another country code ("+971 50 123 4567") are kept whole, with the "+".
// Nothing is cut off: a number with too many digits stays visible and is rejected on submit.
export const cleanPhone = (value) => {
  const text = value.trim();
  let digits = text.replace(/\D/g, "").slice(0, 17);
  if (text.startsWith("+") || text.startsWith("00")) {
    if (text.startsWith("00")) digits = digits.slice(2);
    digits = digits.replace(/^910/, "91");
    // "+91" stays in front while the number is still being typed
    return digits.startsWith("91") && digits.length >= 12 ? digits.slice(2) : `+${digits}`;
  }
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

export const isValidPhone = (phone) => /^([1-9]\d{9}|\+(?!91)\d{8,15})$/.test(phone);

export const PHONE_ERROR =
  "Please enter a 10-digit phone number, or start with + and your country code.";

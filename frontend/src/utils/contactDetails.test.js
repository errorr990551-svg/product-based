import { getPhone, getWhatsAppLink } from "./contactDetails";

test("decodes the phone numbers", () => {
  expect(getPhone("sales")).toEqual({ text: "+91-9910693866", href: "tel:+919910693866" });
  expect(getPhone("service")).toEqual({ text: "+91-9779085987", href: "tel:+919779085987" });
  expect(getPhone("landline")).toEqual({ text: "011-46254603", href: "tel:01146254603" });
});

test("WhatsApp link opens a chat with the sales number", () => {
  expect(getWhatsAppLink()).toMatch(/^https:\/\/wa\.me\/919910693866\?text=Hello%20IOTAFLOW/);
});

import { cleanPhone, isValidPhone } from "./phone";

test.each([
  ["9910693866", "9910693866", true],
  ["+91 99106 93866", "9910693866", true],
  ["919910693866", "9910693866", true],
  ["09910693866", "9910693866", true],
  ["+91 09910693866", "9910693866", true],
  ["0091 9910693866", "9910693866", true],
  ["9123456789", "9123456789", true], // Indian number that itself starts with 91
  ["+971 50 123 4567", "+971501234567", true],
  ["00971501234567", "+971501234567", true],
  ["971501234567", "971501234567", false], // no "+": ask, don't cut it to a wrong number
  ["+919876543", "+919876543", false],
  ["99106938661", "99106938661", false],
  ["12345", "12345", false],
  ["", "", false],
])("%s -> %s", (typed, cleaned, valid) => {
  expect(cleanPhone(typed)).toBe(cleaned);
  expect(isValidPhone(cleaned)).toBe(valid);
});

test.each([
  ["+919910693866", "9910693866"],
  ["919910693866", "9910693866"],
  ["09910693866", "9910693866"],
  ["9910693866", "9910693866"],
  ["+971501234567", "+971501234567"],
])("typed key by key: %s", (keys, result) => {
  expect([...keys].reduce((value, key) => cleanPhone(value + key), "")).toBe(result);
});

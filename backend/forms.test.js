// Every form -> the email it produces. fetch is replaced, so nothing is sent.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import app from "./app.js";

const GMAIL = "akshat99055@gmail.com";
let sent, mailAnswer;

beforeEach(() => {
  sent = [];
  mailAnswer = () => Response.json({ id: "fake" });
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /^https:\/\/api\.resend\.com\/emails$/);
    sent.push(JSON.parse(init.body));
    return mailAnswer();
  };
});

const post = (path, body) =>
  app.request(`/api/${path}`, body instanceof FormData
    ? { method: "POST", body }
    : { method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } },
  { RESEND_API_KEY: "re_fake" });

const form = (fields) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.append(k, v);
  return f;
};

const enquiry = { name: "Ravi & Sons", email: "ravi@example.com", phone: "9876543210", message: "Hi" };
const complaint = { customerName: "Asha", email: "asha@example.com", issueDescription: "No reading" };

test("enquiry: recipients, reply address, plain subject", async () => {
  const res = await post("contact", enquiry);
  assert.equal(res.status, 200);
  assert.deepEqual(sent[0].to, ["contact@iotaflow.com"]);
  assert.deepEqual(sent[0].cc, ["mehak@iotaflow.com", GMAIL, "errorr990551@gmail.com"]);
  assert.equal(sent[0].reply_to, "ravi@example.com");
  assert.equal(sent[0].subject, "IOTAFLOW | New Contact Us Enquiry from Ravi & Sons");
});

test("complaint: Gmail copy, reply address, photo attached", async () => {
  const res = await post("complaint", form({ ...complaint, attachment: new File(["photo"], "meter.jpg") }));
  assert.equal(res.status, 200);
  assert.deepEqual(sent[0].to, ["account@iotaflow.com"]);
  assert.deepEqual(sent[0].cc, ["service@iotaflow.com", GMAIL]);
  assert.equal(sent[0].reply_to, "asha@example.com");
  assert.equal(sent[0].subject, "IOTAFLOW | New Complaint Form Submitted by Asha");
  assert.equal(sent[0].attachments[0].filename, "meter.jpg");
});

test("job application: Gmail copy, reply address, resume attached", async () => {
  const res = await post("apply", form({
    fullName: "Neha", email: "neha@example.com", mobile: "9876543210", role: "Sales & Service",
    resume: new File(["cv"], "neha.pdf"),
  }));
  assert.equal(res.status, 200);
  assert.deepEqual(sent[0].to, ["hr@iotaflow.com"]);
  assert.deepEqual(sent[0].cc, [GMAIL]);
  assert.equal(sent[0].reply_to, "neha@example.com");
  assert.equal(sent[0].subject, "IOTAFLOW | New Job Application - Sales & Service - Neha");
  assert.equal(sent[0].attachments[0].filename, "neha.pdf");
});

test("a mistyped email address still gets the enquiry through, without a reply address", async () => {
  for (const email of ["ravi@gmail", "ravi@@x.com", "a..b@x.com", "ravi@x.com, z@y.com", "ravi@x.com\nBcc: z@y.com", "x".repeat(300) + "@x.com"]) {
    sent = [];
    assert.equal((await post("contact", { ...enquiry, email })).status, 200, email);
    assert.equal(sent.length, 1, email);
    assert.equal(sent[0].reply_to, undefined, email);
  }
});

test("HTML and line breaks typed by a visitor are harmless", async () => {
  await post("contact", { ...enquiry, name: "A\r\nBcc: z@y.com", message: '<a href="http://bad">x</a>' });
  assert.equal(sent[0].subject, "IOTAFLOW | New Contact Us Enquiry from A Bcc: z@y.com");
  assert.ok(!sent[0].html.includes("<a href"));
  assert.ok(sent[0].html.includes("&lt;a href"));
});

test("missing fields are refused and no email is sent", async () => {
  assert.equal((await post("contact", {})).status, 400);
  assert.equal((await post("complaint", form({ email: "a@b.com" }))).status, 400);
  assert.equal((await post("apply", form({ fullName: "Neha" }))).status, 400);
  assert.equal(sent.length, 0);
});

test("if the mail service refuses, the visitor is told it failed", async () => {
  mailAnswer = () => Response.json({ name: "validation_error", message: "no" }, { status: 422 });
  const res = await post("contact", enquiry);
  assert.equal(res.status, 500);
  assert.equal((await res.json()).success, false);
});

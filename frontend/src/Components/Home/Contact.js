import "../../styles/bootstrap-icons-subset.css";
import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import "./Contact.css";
import api from "../../services/api";
import trackEvent from "../../utils/trackEvent";
import { usePopup } from "../../context/PopupContext";
import LazyIframe from "../LazyIframe";
import PhoneLink from "../common/PhoneLink";
import ThankYou from "../common/ThankYou";
import { cleanPhone, isValidPhone, PHONE_ERROR } from "../../utils/phone";
import { formErrorText } from "../../utils/formError";

const EMPTY_FORM = { name: "", email: "", phone: "", location: "", company: "", message: "" };

const Contact = () => {
  const { contactDetailsRevealed, openPopup, markSubmitted } = usePopup();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [sentName, setSentName] = useState(null); // null until the form was sent
  const [error, setError] = useState("");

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
      trackEvent("generate_lead", { form_name: "contact_page" });
      markSubmitted();
      setSentName(formData.name);
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("Submission error:", err);
      setError(formErrorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Banner */}
      <section className="contact-banner">
        <img
          src={require("../../images/Contact us page.webp")}
          alt="Map with the IOTAFLOW Systems office in Mayapuri, New Delhi"
          className="contact-banner-img"
        />
      </section>

      {/* Contact Form Section */}
      <Container className="contact-form-section py-5">
        <Row>
          {/* Left Info Section */}
          <Col md={6} className="contact-info">
            <h1 className="mb-3">Contact IOTAFLOW Systems</h1>
            <p>Here’s how you can reach us,</p>
            <p className="mt-3">
              IOTAFLOW Systems Pvt. Ltd. manufactures electromagnetic, ultrasonic, vortex, turbine and other industrial flow meters in New Delhi and supplies them across India and overseas. Contact us for product selection, price quotations, calibration, installation support or after-sales service.
            </p>
            <p>
              For a faster quote, tell us the fluid, pipe size, flow range, operating pressure and temperature, and the output or communication you need. Our application engineers will recommend the right meter for your process.
            </p>

            <h2 className="h5 mt-4">Talk to sales</h2>
            {contactDetailsRevealed ? (
              <p>
                📞 <PhoneLink place="contact_page" /> <br />
                ☎️ <PhoneLink phone="landline" place="contact_page" /> <br />
                📧 contact@iotaflow.com
              </p>
            ) : (
              <button
                onClick={() => openPopup("reveal_contact")}
                className="btn btn-warning btn-sm mt-1 mb-2 fw-bold"
                style={{ backgroundColor: "#ffd700", border: "none", color: "black" }}
              >
                Show Sales Contact
              </button>
            )}

            <h2 className="h5 mt-4">Contact Service Support</h2>
            {contactDetailsRevealed ? (
              <p>
                📞 <PhoneLink phone="service" place="contact_page" /> <br />
                📧 account@iotaflow.com
              </p>
            ) : (
              <button
                onClick={() => openPopup("reveal_contact")}
                className="btn btn-warning btn-sm mt-1 mb-2 fw-bold"
                style={{ backgroundColor: "#ffd700", border: "none", color: "black" }}
              >
                Show Support Contact
              </button>
            )}

            <div className="social-icons mt-3 mb-5 mb-md-0">
              <a href="https://www.linkedin.com/company/iota-flow-systems-private-limited/" target="_blank" rel="noopener noreferrer" aria-label="IOTAFLOW on LinkedIn"><i className="bi bi-linkedin"></i></a>
              <a href="https://www.instagram.com/iotaflow_systems/" target="_blank" rel="noopener noreferrer" aria-label="IOTAFLOW on Instagram"><i className="bi bi-instagram"></i></a>
              <a href="https://x.com/iotaflowsystem" target="_blank" rel="noopener noreferrer" aria-label="IOTAFLOW on X (Twitter)"><i className="bi bi-twitter-x"></i></a>
            </div>
          </Col>

          {/* Right Form Section */}
          <Col md={6}>
            {sentName !== null ? (
              <ThankYou formName="contact_page" name={sentName} buttonText="Send another enquiry" onClose={() => setSentName(null)} />
            ) : (
              <>
                <h2 className="mb-3">Drop in your details below</h2>
                <p>Let our experts take over from here!</p>

                <Form onSubmit={handleSubmit}>
                  <Row className="g-3 mb-3">
                    <Col xs={12} sm>
                      <Form.Control
                        type="text"
                        placeholder="Name"
                        aria-label="Name"
                        autoComplete="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Col>
                    <Col xs={12} sm>
                      <Form.Control
                        type="email"
                        placeholder="Email"
                        aria-label="Email"
                        autoComplete="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Col>
                  </Row>

                  <Row className="g-3 mb-3">
                    <Col xs={12} sm>
                      <Form.Control
                        type="tel"
                        placeholder="Phone Number"
                        aria-label="Phone Number"
                        autoComplete="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </Col>
                    <Col xs={12} sm>
                      <Form.Control
                        type="text"
                        placeholder="Company"
                        aria-label="Company"
                        autoComplete="organization"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>

                  <Row className="g-3 mb-3">
                    <Col xs={12} sm>
                      <Form.Control
                        type="text"
                        placeholder="Location"
                        aria-label="Location"
                        autoComplete="address-level2"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Message"
                      aria-label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  {error && <Alert variant="danger">{error}</Alert>}

                  <Button
                    className="send-btn w-100"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "SEND MESSAGE"}
                  </Button>
                </Form>
              </>
            )}
          </Col>
        </Row>
      </Container>

      {/* Location Section */}
      <section className="contact-location py-5">
        <Container>
          <Row>
            <Col md={4} className="text-center mb-3">
              <h3 className="h6 text-uppercase">Our Location</h3>
              <p>C-2/13, Phase-II, Mayapuri Industrial Area, New Delhi – 110064 India</p>
            </Col>
            <Col md={4} className="text-center mb-3">
              <h3 className="h6 text-uppercase">Mailing Address</h3>
              {contactDetailsRevealed ? (
                <p>contact@iotaflow.com</p>
              ) : (
                <button
                  onClick={() => openPopup("reveal_contact")}
                  className="btn btn-link text-warning fw-bold p-0"
                  style={{ textDecoration: "none" }}
                >
                  Show Email
                </button>
              )}
            </Col>
            <Col md={4} className="text-center mb-3">
              <h3 className="h6 text-uppercase">Call Us Anytime</h3>
              {contactDetailsRevealed ? (
                <p><PhoneLink place="contact_page" /> <br /> <PhoneLink phone="landline" place="contact_page" /></p>
              ) : (
                <button
                  onClick={() => openPopup("reveal_contact")}
                  className="btn btn-link text-warning fw-bold p-0"
                  style={{ textDecoration: "none" }}
                >
                  Show Phone Number
                </button>
              )}
            </Col>
          </Row>
        </Container>

        <div className="map-container">
          <LazyIframe
            title="IOTAFLOW Systems location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2619677918765!2d77.1224383!3d28.621909699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d034d4c4c02d3%3A0x4b397a3052ad9053!2sIOTAFLOW%20Systems%20Pvt%20Ltd%20-%20Flow%20meter%20manufacturer%20%26%20exporter%20in%20india!5e0!3m2!1sen!2sin!4v1755784905876!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;

import React, { useState } from "react";
import "./Contact.css";

import {
  FaWhatsapp,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaRegQuestionCircle
} from "react-icons/fa";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderId: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = encodeURIComponent(
      `VELORA Support - ${formData.subject}`
    );

    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Order ID: ${formData.orderId}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section className="velora-contact">

      {/* Contact Banner */}
      <section className="contact-hero">

        <span className="contact-small-title">
          WE ARE HERE FOR YOU
        </span>

        <h1>Let's Talk</h1>

        <p>
          Have a question about your order or our collection?
          We'd love to hear from you.
        </p>

      </section>

      {/* Contact Cards */}
      <section className="contact-details">

        <section className="contact-section-heading">
          <span>GET IN TOUCH</span>
          <h2>We'd Love To Hear From You</h2>
        </section>

        <section className="contact-card-grid">

          {/* WhatsApp */}
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <section className="contact-icon">
              <FaWhatsapp />
            </section>

            <h3>WhatsApp</h3>

            <p>Chat with us for quick assistance.</p>

            <span className="contact-link">
              Message Us <FaArrowRight />
            </span>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/YOUR_INSTAGRAM_USERNAME/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <section className="contact-icon">
              <FaInstagram />
            </section>

            <h3>Instagram</h3>

            <p>Follow our latest styles and updates.</p>

            <span className="contact-link">
              Follow Us <FaArrowRight />
            </span>
          </a>

          {/* Phone */}
          <a
            href="tel:+91XXXXXXXXXX"
            className="contact-card"
          >
            <section className="contact-icon">
              <FaPhoneAlt />
            </section>

            <h3>Call Us</h3>

            <p>Speak with our customer support team.</p>

            <span className="contact-link">
              Call Now <FaArrowRight />
            </span>
          </a>

          {/* Email */}
          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="contact-card"
          >
            <section className="contact-icon">
              <FaEnvelope />
            </section>

            <h3>Email Us</h3>

            <p>Send us your queries and feedback.</p>

            <span className="contact-link">
              Send Email <FaArrowRight />
            </span>
          </a>

        </section>

      </section>

      {/* Contact Form */}
      <section className="contact-form-section">

        <section className="contact-form-info">

          <span>CONTACT SUPPORT</span>

          <h2>How Can We Help You?</h2>

          <p>
            Send us a message and we'll help you
            with your shopping experience.
          </p>

          <section className="contact-extra-info">

            <section>
              <FaMapMarkerAlt />
              <span>
                Chennai, Tamil Nadu, India
              </span>
            </section>

            <section>
              <FaClock />
              <span>
                Monday - Saturday
                <br />
                9 AM - 6 PM
              </span>
            </section>

          </section>

        </section>

        <form
          className="velora-contact-form"
          onSubmit={handleSubmit}
        >

          <section className="contact-input-row">

            <section className="contact-input-group">
              <label>Full Name *</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </section>

            <section className="contact-input-group">
              <label>Email Address *</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </section>

          </section>

          <section className="contact-input-group">
            <label>Order ID (Optional)</label>

            <input
              type="text"
              name="orderId"
              placeholder="Enter your order ID"
              value={formData.orderId}
              onChange={handleChange}
            />
          </section>

          <section className="contact-input-group">
            <label>Subject *</label>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">Choose a subject</option>
              <option value="Order Status">Order Status</option>
              <option value="Delivery">Delivery</option>
              <option value="Return and Refund">
                Return & Refund
              </option>
              <option value="Product Enquiry">
                Product Enquiry
              </option>
              <option value="Payment">Payment</option>
              <option value="Other">Other</option>
            </select>
          </section>

          <section className="contact-input-group">
            <label>Your Message *</label>

            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </section>

          <button
            type="submit"
            className="contact-submit-btn"
          >
            Send Message <FaArrowRight />
          </button>

          <p className="contact-form-note">
            Your message will open in your email app.
          </p>

        </form>

      </section>

      {/* FAQ */}
      <section className="contact-faq">

        <section className="contact-section-heading">
          <span>NEED HELP?</span>
          <h2>Frequently Asked Questions</h2>
        </section>

        <section className="faq-list">

          <details>
            <summary>
              <FaRegQuestionCircle />
              How can I track my order?
            </summary>

            <p>
              Visit the My Orders page to check your
              order status and delivery details.
            </p>
          </details>

          <details>
            <summary>
              <FaRegQuestionCircle />
              How can I return a product?
            </summary>

            <p>
              Contact our support team with your
              Order ID for return assistance.
            </p>
          </details>

          <details>
            <summary>
              <FaRegQuestionCircle />
              How can I contact customer support?
            </summary>

            <p>
              You can contact us through WhatsApp,
              Instagram, phone or email.
            </p>
          </details>

          <details>
            <summary>
              <FaRegQuestionCircle />
              How long does delivery take?
            </summary>

            <p>
              Delivery time depends on your location
              and the shipping method.
            </p>
          </details>

        </section>

      </section>

      {/* Bottom Message */}
      <section className="contact-bottom">

        <h2>Thank You For Choosing VELORA</h2>

        <p>
          Your style. Your story. Our VELORA.
        </p>

      </section>

    </section>
  );
}

export default Contact;

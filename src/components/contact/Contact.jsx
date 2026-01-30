import React, { useState } from "react";
import "./contact.css";
import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_culrsiv";
const TEMPLATE_ID = "template_grwe2t6";
const PUBLIC_KEY = "gzxxfXUFQ4F6qK1wY";

const Contact = () => {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    const form = new FormData(e.target);

    // Prepare the data object
    // IMPORTANT: Ensure the keys below (name, email, project) MATCH 
    // the variables in your EmailJS Template exactly (e.g., {{name}}, {{email}}).
    // If your template uses {{user_name}}, change the key below to 'user_name'.
    const templateParams = {
      name: form.get("Name"),
      email: form.get("Email"),
      project: form.get("Project"),
    };

    // Send the email
    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setIsSending(false);
          e.target.reset(); // Clear the form fields
          alert("Message sent successfully!"); // Simple user feedback
        },
        (error) => {
          console.log("FAILED...", error);
          setIsSending(false);
          alert("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Contact</h2>
      <span className="section__subtitle">Get in touch</span>

      <div className="contact__container container grid">
        {/* ===== CONTACT CARDS ===== */}
        <div className="contact__info">
          <a href="mailto:ujwalbudhathoki9@gmail.com" className="contact__card">
            <i className="bx bx-mail-send contact__card-icon"></i>
            <h3 className="contact__card-title">Email</h3>
            <span className="contact__card-data">ujwalbudhathoki9@gmail.com</span>
            <span className="contact__button">
              Write me <i className="bx bx-right-arrow-alt"></i>
            </span>
          </a>

          <a
            href="https://wa.me/447570732940"
            target="_blank"
            rel="noreferrer"
            className="contact__card"
          >
            <i className="bx bxl-whatsapp contact__card-icon"></i>
            <h3 className="contact__card-title">WhatsApp</h3>
            <span className="contact__card-data">+44 7570 732940</span>
            <span className="contact__button">
              Write me <i className="bx bx-right-arrow-alt"></i>
            </span>
          </a>

          <a
            href="https://m.me/8296194977138299"
            target="_blank"
            rel="noreferrer"
            className="contact__card"
          >
            <i className="bx bxl-messenger contact__card-icon"></i>
            <h3 className="contact__card-title">Messenger</h3>
            <span className="contact__card-data">Facebook chat</span>
            <span className="contact__button">
              Write me <i className="bx bx-right-arrow-alt"></i>
            </span>
          </a>
        </div>

        {/* ===== CONTACT FORM ===== */}
        <div className="contact__content">
          <h3 className="contact__title">Assign me your project</h3>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="Name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="contact__form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="Email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                required
              />
            </div>

            <div className="contact__form-field">
              <label htmlFor="project">Project</label>
              <textarea
                id="project"
                name="Project"
                placeholder="Describe your project — goals, timeline, budget, or links"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="button button--flex"
              disabled={isSending} // Disable button while sending
              style={{ cursor: isSending ? "not-allowed" : "pointer" }}
            >
              {isSending ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <i className="bx bx-send button__icon" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
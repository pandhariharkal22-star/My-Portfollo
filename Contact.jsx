import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(""); // Can be 'sending', 'success', or 'error'

  const sendEmail = (e) => {
    e.preventDefault(); // Prevent page reload
    setStatus("sending");

    // 🛑 PASTE YOUR EMAILJS IDs HERE 🛑
    const serviceID = "service_r9d12jk";
    const templateID = "template_s6npaue";
    const publicKey = "XLI-vCGtce8_1w9Jw";
    emailjs
      .sendForm(serviceID, templateID, form.current, {
        publicKey: publicKey,
      })
      .then(
        () => {
          setStatus("success");
          form.current.reset(); // Clear form fields

          // Hide success message after 4 seconds
          setTimeout(() => setStatus(""), 4000);
        },
        (error) => {
          console.error("EMAILJS FAILED...", error.text);
          setStatus("error");

          // Hide error message after 4 seconds
          setTimeout(() => setStatus(""), 4000);
        }
      );
  };

  return (
    <div className="contact-container">
      <div className="contact-left">
        <img src="./contect.png" alt="contact" />
      </div>

      <div className="contact-right">
        <h2>CONTACT US</h2>

        <form className="form" ref={form} onSubmit={sendEmail}>
          {/* Added 'name' attributes: important for EmailJS to match template variables */}
          <input type="text" name="user_name" placeholder="Name" required />
          <input type="email" name="user_email" placeholder="Email" required />
          <textarea name="message" placeholder="Message" required></textarea>

          <button type="submit" className="hire-btn" disabled={status === "sending"}>
            {status === "sending" ? "SENDING..." : "SUBMIT"}
          </button>
        </form>

        {/* Status Messages UI below form */}
        {status === "success" && (
          <p style={{ color: "green", marginTop: "10px", fontWeight: "bold" }}>
            Message sent successfully! ✅
          </p>
        )}
        {status === "error" && (
          <p style={{ color: "red", marginTop: "10px", fontWeight: "bold" }}>
            Failed to send message. Please try again. ❌
          </p>
        )}
      </div>


    </div>
  );
}

export default Contact;
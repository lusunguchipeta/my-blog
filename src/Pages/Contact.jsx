import React from "react";
import ContactForm from "../Components/ContactForm";

export default function Contact() {
  return (
    <div className="container text-center" id="contact">
      <h2 className="text-center">Contact Me</h2>
      <p>Feel free to reach out if you want to connect or share ideas!</p>
      <ContactForm />
    </div>
  );
}

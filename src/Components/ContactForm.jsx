import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Message sent!");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
      <input
        type="text"
        name="name"
        placeholder="Your name"
        value={formData.name}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:border-pink-600"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Your email"
        value={formData.email}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:border-pink-600"
        required
      />

      <textarea
        name="message"
        placeholder="Write your message..."
        value={formData.message}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:border-pink-600"
        rows="5"
        required
      />

      <button
        type="submit"
        className="bg-pink-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-pink-800 transition"
      >
        Send Message
      </button>
    </form>
  );
}

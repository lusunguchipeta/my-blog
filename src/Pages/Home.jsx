// src/Pages/Home.jsx
import React from "react";
import BlogList from "../Components/BlogList";

export default function Home() {
  return (
    <section id="home" className="px-6 py-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-pink-700 text-center mb-6">
        Welcome to My Blog 🌿
      </h2>

      <p className="text-gray-700 text-center mb-8">
        Explore my journey, hobbies, thoughts and experiences.
      </p>

      <BlogList />
    </section>
  );
}

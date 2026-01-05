// src/Components/BlogList.jsx
import React from "react";
import BlogPost from "./BlogPost";

export default function BlogList() {
  const posts = [
    {
      title: "My First Blog",
      date: "Jan 2025",
      content:
        "Welcome to my very first blog post! This space marks the beginning of my journey into sharing my experiences, thoughts, and the things I learn along the way. I’m excited to grow, improve, and document every step.",
    },
    {
      title: "My Hobbies",
      date: "Feb 2025",
      content:
        "I enjoy listening to music when coding — it keeps me focused and inspired. I also love going out with friends, exploring new places, and having meaningful conversations that open my mind to new ideas.",
    },
    {
      title: "Learning React",
      date: "Mar 2025",
      content:
        "I started learning React in October, and the journey has been amazing. I’m discovering how powerful and flexible React is for building modern web applications. Every day I learn something new about components, rendering, and building smooth user experiences.",
    },
    {
      title: "My Skills",
      date: "Apr 2025",
      content:
        "Through consistent practice with React, I have gained skills in components, props, rendering mechanisms, and handling events using state. I’ve also become comfortable with component-level variables, conditional rendering, and writing clean UI using the ternary operator. My growth has been steady and rewarding.",
    },
  ];

  return (
    <div className="grid gap-6 mt-8 sm:grid-cols-1 md:grid-cols-2">
      {posts.map((post, index) => (
        <BlogPost key={index} {...post} />
      ))}
    </div>
  );
}

"use client";

import React from "react";

const StartupHassanHub: React.FC = () => {
  const startups = [
    {
      img: "https://images.unsplash.com/photo-1581091870623-6a8b2e0e7e1c?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Tech Startup",
      desc: "Innovative tech solutions curated by Hassan."
    },
    {
      img: "https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Health Startup",
      desc: "Health-focused startups and insights."
    },
    {
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Eco Startup",
      desc: "Sustainable business ideas and projects."
    },
    {
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Fintech Startup",
      desc: "Finance and technology innovations."
    }
  ];

  const heroImg = "https://images.unsplash.com/photo-1581091870623-6a8b2e0e7e1c?crop=entropy&cs=tinysrgb&fit=max&w=1200&q=80";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-green-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold">Startup Hassan Hub</h1>
        <nav className="flex gap-6 font-medium">
          <a href="#startups" className="hover:underline">Startups</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-64 mt-6 mx-8 rounded-lg overflow-hidden shadow-lg">
        <img
          src={heroImg}
          alt="Startup Hassan Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25 flex flex-col justify-center items-center text-white text-center">
          <h2 className="text-4xl font-bold">Innovate with Hassan</h2>
          <p className="mt-2 text-lg">Explore startups, ideas, and success stories.</p>
        </div>
      </section>

      {/* Startups Section */}
      <section id="startups" className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {startups.map((startup, i) => (
          <div key={i} className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition transform duration-300">
            <img src={startup.img} alt={startup.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{startup.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{startup.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-green-600 text-center py-6 text-white text-sm mt-6 shadow-inner">
        © {new Date().getFullYear()} Startup Hassan Hub
      </footer>
    </div>
  );
};

export default StartupHassanHub;

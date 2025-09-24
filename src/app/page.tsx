'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4">
          Welcome to TechZone Laptops 💻
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Your one-stop shop for high-performance laptops and unbeatable service.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At TechZone, we specialize in delivering top-notch laptops for students, professionals, and gamers. With a wide range of brands including Dell, HP, Lenovo, Apple, and more — we ensure quality, warranty, and customer satisfaction with every purchase.
        </p>
      </section>

      {/* Featured Laptops */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-indigo-600 mb-8">
          Featured Laptops
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Dell XPS 15</h3>
            <p className="text-gray-700 text-sm">
              Powerful performance with Intel i7, 16GB RAM, and stunning 4K display.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">MacBook Pro M2</h3>
            <p className="text-gray-700 text-sm">
              Apple Silicon speed, Retina display, and long battery life — perfect for creators.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">HP Pavilion Gaming</h3>
            <p className="text-gray-700 text-sm">
              Budget-friendly gaming laptop with NVIDIA graphics and fast SSD storage.
            </p>
          </div>
        </div>
      </section>

      {/* About the Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-indigo-700">
          About TechZone
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Since 2017, TechZone has been a reliable name in laptop retail and service. We focus on quality, affordability, and personalized support. Whether you're buying a laptop for work, study, or gaming — our expert team is here to guide you to the perfect device.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
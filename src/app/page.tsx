"use client";
import { FC } from "react";

import Image from "next/image";

const HomePage: FC = () => {
  return (
    <main className="bg-gray-900 text-white">
      {/* Hero Section with Navbar */}
      <section className="relative h-screen w-full">
        <div className="absolute inset-0">
          <Image
            src="/kampo-bg.jpg"
            alt="Kampo Ibayo"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Navbar */}
        <header className="absolute top-0 left-0 w-full bg-black/70 z-10">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6 text-white">
            <h1 className="text-2xl font-bold">
              <span className="text-red-500">Kampo</span> Ibayo
            </h1>
            <ul className="hidden md:flex space-x-8 text-sm font-medium">
              <li><a href="#home" className="hover:text-red-400">Home</a></li>
              <li><a href="#about" className="hover:text-red-400">About</a></li>
              <li><a href="#amenities" className="hover:text-red-400">Amenities</a></li>
              <li><a href="#booking" className="hover:text-red-400">Booking</a></li>
              <li><a href="#gallery" className="hover:text-red-400">Gallery</a></li>
              <li><a href="#contact" className="hover:text-red-400">Contact</a></li>
            </ul>
            <div className="ml-6 text-2xl">👤</div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Kampo Ibayo</h2>
          <p className="text-lg md:text-xl mb-6">
            Your Peaceful escape in <span className="font-semibold">Gentri Cavite</span>
          </p>
          <a className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
            Book Now
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold mb-6 text-center">About Our Resort</h3>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Image
            src="/about.jpg"
            alt="About Kampo Ibayo"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
          />
          <div>
            <h4 className="text-xl font-semibold mb-4">Experience Nature Like Never Before</h4>
            <p className="text-gray-300 leading-relaxed">
              Kampo Ibayo offers a private resort experience in General Trias, Cavite.
              Escape from the hustle of the city and enjoy peace, fresh air, and a relaxing
              environment with modern amenities and beautiful nature surroundings.
            </p>
            <div className="flex gap-6 mt-6 text-red-500 text-2xl">
              <span>🏊</span>
              <span>🏡</span>
              <span>🔥</span>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="bg-gray-800 py-16 px-6">
        <h3 className="text-2xl font-bold text-center mb-10">Our Amenities</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { icon: "🏊", title: "Swimming Pool", desc: "Large pool with clean, refreshing water" },
            { icon: "🍖", title: "Grill Area", desc: "Cook your favorite meals anytime" },
            { icon: "🛏️", title: "Cozy Bedrooms", desc: "Spacious and comfortable rooms" },
            { icon: "🎤", title: "Karaoke", desc: "Sing and enjoy with friends" },
            { icon: "🥘", title: "Kitchen", desc: "Cook and prepare meals with ease" },
            { icon: "🎯", title: "Recreation", desc: "Fun activities for kids and adults" },
          ].map((amenity, i) => (
            <div key={i} className="bg-gray-700 p-6 rounded-lg shadow-lg text-center">
              <div className="text-3xl mb-4">{amenity.icon}</div>
              <h4 className="text-lg font-semibold">{amenity.title}</h4>
              <p className="text-gray-300 text-sm mt-2">{amenity.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="container mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold text-center mb-10">Galleries</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["g1.jpg", "g2.jpg", "g3.jpg", "g4.jpg", "g5.jpg", "g6.jpg"].map((img, i) => (
            <Image
              key={i}
              src={`/${img}`}
              alt={`Gallery ${i + 1}`}
              width={400}
              height={300}
              className="rounded-lg shadow-lg"
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-800 py-16 px-6">
        <h3 className="text-2xl font-bold text-center mb-10">Contact Us</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Image
            src="/map.png"
            alt="Map Location"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
          />
          <div>
            <p className="mb-2"><span className="font-semibold">Location:</span> Block 12 Lot 2B Brgy. Tapia, Gen. Trias, Cavite</p>
            <p className="mb-2"><span className="font-semibold">Mobile:</span> +63 912 345 6789</p>
            <p className="mb-2"><span className="font-semibold">Email:</span> kampoibayo@gmail.com</p>
            <p className="mb-6"><span className="font-semibold">Operating Hours:</span> 9AM – 11PM</p>
            <a className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
              Message us on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-gray-400 text-sm">
        © 2025 Kampo Ibayo. All Rights Reserved.
      </footer>
    </main>
  );
};

export default HomePage;

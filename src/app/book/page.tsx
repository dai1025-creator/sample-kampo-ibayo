"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function BookingPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    guests: "",
    checkIn: "",
    checkOut: "",
    pet: false,
    specialRequest: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    // TODO: Send booking data to backend API
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/kampo-bg.jpg" // background image path
          alt="Kampo Ibayo Resort"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Booking Form */}
      <div className="relative z-10 bg-gray-900 text-white p-8 rounded-lg shadow-xl max-w-lg w-full">
        <h2 className="text-2xl font-bold mb-6 text-center">Book your Stay</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
            required
          />

          {/* Email + Mobile */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Guests */}
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
            required
          >
            <option value="">Select number of Guest</option>
            {[...Array(20)].map((_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1} Guest</option>
            ))}
          </select>

          {/* Check-in / Check-out */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Pet Info */}
          <label className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              name="pet"
              checked={formData.pet}
              onChange={handleChange}
              className="w-4 h-4 accent-red-500"
            />
            <span>I will be bringing a pet</span>
          </label>

          {/* Special Request */}
          <textarea
            name="specialRequest"
            placeholder="Any special accommodations or request..."
            value={formData.specialRequest}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-500"
            rows={3}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-md text-white font-semibold"
          >
            Reserve Now
          </Button>
        </form>
      </div>
    </main>
  );
}




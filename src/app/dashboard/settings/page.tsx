"use client";

import React, { useState } from "react";
import { Switch } from "@headlessui/react";

export default function Settings() {
  // Profile
  const [username, setUsername] = useState("JohnDoe");
  const [email, setEmail] = useState("johndoe@email.com");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState<string | null>(null);

  // Toggles
  const [reviewsEnabled, setReviewsEnabled] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  // Bookings
  const [maxBookings, setMaxBookings] = useState(20);

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-2xl shadow-md space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">⚙️ Account Settings</h2>

      {/* Profile Picture */}
      <div className="flex items-center space-x-4">
        <img
          src={profilePic || "/default-avatar.png"}
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover border"
        />
        <div>
          <label
            htmlFor="profilePic"
            className="cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Change Picture
          </label>
          <input
            id="profilePic"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>
      </div>

      {/* Username */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Change Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:ring-2 focus:ring-red-500"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">Preferences</h3>

        {/* Reviews */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700">Allow Guests to Give Reviews</span>
          <Switch
            checked={reviewsEnabled}
            onChange={setReviewsEnabled}
            className={`${
              reviewsEnabled ? "bg-blue-600" : "bg-gray-300"
            } relative inline-flex h-6 w-12 items-center rounded-full`}
          >
            <span
              className={`${
                reviewsEnabled ? "translate-x-6" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-white transition`}
            />
          </Switch>
        </div>

        {/* Email Notifications */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700">Email Notifications</span>
          <Switch
            checked={emailNotif}
            onChange={setEmailNotif}
            className={`${
              emailNotif ? "bg-green-600" : "bg-gray-300"
            } relative inline-flex h-6 w-12 items-center rounded-full`}
          >
            <span
              className={`${
                emailNotif ? "translate-x-6" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-white transition`}
            />
          </Switch>
        </div>

        {/* SMS Notifications */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700">SMS Notifications</span>
          <Switch
            checked={smsNotif}
            onChange={setSmsNotif}
            className={`${
              smsNotif ? "bg-purple-600" : "bg-gray-300"
            } relative inline-flex h-6 w-12 items-center rounded-full`}
          >
            <span
              className={`${
                smsNotif ? "translate-x-6" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-white transition`}
            />
          </Switch>
        </div>
      </div>

      {/* Max Bookings */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Max Current Bookings</label>
        <input
          type="number"
          min={0}
          max={100}
          value={maxBookings}
          onChange={(e) => setMaxBookings(Math.max(0, Number(e.target.value)))}
          className="mt-1 w-32 px-3 py-2 border border-gray-300 rounded-md text-gray-900 focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Security Section */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-800">🔒 Backup & Security</h3>
        <button className="w-full px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
          Reset Admin Password
        </button>
        <button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
          Delete All Reservations
        </button>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">
          Save Changes
        </button>
      </div>
    </div>
  );
}

"use client";

import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";

type Booking = {
  id: number;
  fullName: string;
  email: string;
  guests: number;
  checkIn: string;
  checkOut: string;
};

export default function BookingsPage() {
  // Dummy data (replace later with DB/API data)
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 1,
      fullName: "Juan Dela Cruz",
      email: "juan@example.com",
      guests: 4,
      checkIn: "2025-08-26",
      checkOut: "2025-08-28",
    },
    {
      id: 2,
      fullName: "Maria Clara",
      email: "maria@example.com",
      guests: 2,
      checkIn: "2025-09-01",
      checkOut: "2025-09-03",
    },
  ]);

  const handleDelete = (id: number) => {
    setBookings(bookings.filter((booking) => booking.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Bookings</h1>

      <div className="overflow-x-auto rounded-lg shadow border border-gray-700">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-800 text-gray-200">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Guests</th>
              <th className="p-3">Check-In</th>
              <th className="p-3">Check-Out</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-gray-700 hover:bg-gray-800/50"
                >
                  <td className="p-3">{booking.fullName}</td>
                  <td className="p-3">{booking.email}</td>
                  <td className="p-3">{booking.guests}</td>
                  <td className="p-3">{booking.checkIn}</td>
                  <td className="p-3">{booking.checkOut}</td>
                  <td className="p-3 flex justify-center gap-2">
                    <button
                      className="bg-gray-600 hover:bg-gray-500 p-2 rounded"
                      aria-label="Edit booking"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="bg-red-600 hover:bg-red-500 p-2 rounded"
                      aria-label="Delete booking"
                      onClick={() => handleDelete(booking.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center p-6 text-gray-400">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

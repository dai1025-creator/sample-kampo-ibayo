"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function BookingConfirmation() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/kampo-bg.jpg" // pool background
          alt="Kampo Ibayo"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Confirmation Card */}
      <div className="relative z-10 bg-gray-900 text-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
        <h2 className="text-2xl font-bold mb-4">
          Thank you for booking at Kampo Ibayo!
        </h2>
        <p className="text-gray-300 mb-6">Reservation Details</p>

        <div className="text-left space-y-3 text-sm bg-gray-800 p-4 rounded-lg">
          <p><span className="font-semibold">Guest Name:</span> John Doe</p>
          <p><span className="font-semibold">Date:</span> June 26, 2025</p>
          <p><span className="font-semibold">Time:</span> 3:00 pm – 11:00 am</p>
          <p><span className="font-semibold">Party Size:</span> 15 guests</p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <Button
            onClick={() => router.push("/")}
            className="bg-gray-700 hover:bg-gray-600 w-full"
          >
            Back to Home
          </Button>
          <Button
            onClick={() => router.push("/booking/details")}
            className="bg-red-600 hover:bg-red-700 w-full"
          >
            View my Booking
          </Button>
        </div>
      </div>
    </main>
  );
}

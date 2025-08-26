"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function BookingDetails() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/kampo-bg.jpg" // background pool image
          alt="Kampo Ibayo"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Booking Details Card */}
      <div className="relative z-10 bg-gray-900 text-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
        <h2 className="text-2xl font-bold mb-6">View My Booking</h2>

        <div className="text-left space-y-3 text-sm bg-gray-800 p-4 rounded-lg">
          <p><span className="font-semibold">Booking Reference:</span> RES-000123</p>
          <p><span className="font-semibold">Guest Name:</span> John Doe</p>
          <p><span className="font-semibold">Check-in:</span> June 26, 2025</p>
          <p><span className="font-semibold">Check-out:</span> June 27, 2025</p>
          <p><span className="font-semibold">Number of Guests:</span> 15 guests</p>
          <p><span className="font-semibold">Total Price:</span> PHP 9,000</p>
          <p><span className="font-semibold">Booking Status:</span> <span className="text-green-400">Confirmed</span></p>
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <Button
            onClick={() => router.push("/")}
            className="bg-gray-700 hover:bg-gray-600 w-full"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}

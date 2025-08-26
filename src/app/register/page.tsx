"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#3b0d0d]">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
        {/* Left Side */}
        <div className="md:w-1/2 bg-gray-900 text-white p-10 flex flex-col justify-center">
          <h1 className="text-2xl font-bold mb-6">
            <span className="text-red-500">Kampo</span> Ibayo
          </h1>
          <p className="mb-8 text-gray-300">Where adventure meets comfort</p>

          <ul className="space-y-4 text-gray-300">
            <li>🔥 <span className="font-semibold">Premium Camping</span> – Modern facilities in pristine wilderness.</li>
            <li>🌄 <span className="font-semibold">Breathtaking Views</span> – Unmatched natural beauty.</li>
            <li>🔒 <span className="font-semibold">24/7 Security</span> – Your safety is our priority.</li>
            <li>⚡ <span className="font-semibold">Easy Booking</span> – Reserve your spot in minutes.</li>
          </ul>

          <p className="mt-10 text-sm italic text-gray-400">
            “The best camping experience I’ve ever had!” <br /> – Mark D., Happy Camper
          </p>
        </div>

        {/* Right Side (Form) */}
        <div className="md:w-1/2 p-10">
          <h2 className="text-xl font-bold mb-6">Create Account</h2>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input type="text" placeholder="First Name" />
              <Input type="text" placeholder="Last Name" />
            </div>
            <Input type="email" placeholder="Email Address" />
            <Input type="password" placeholder="Password" />
            <Input type="password" placeholder="Confirm Password" />

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="w-4 h-4" /> 
              I agree to the{" "}
              <Link href="/privacy-policy" className="text-red-500 hover:underline">
                Terms and Privacy Policy
              </Link>
            </label>

            <Button className="w-full bg-red-600 hover:bg-red-700">
              Create Account →
            </Button>
          </form>

          <p className="text-sm text-center mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-red-500 hover:underline">
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-gray-500 mt-8">
            © 2025 Kampo Ibayo. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}

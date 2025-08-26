"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LoginPage() {
  const [tab, setTab] = useState("signin");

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

        {/* Right Side */}
        <div className="md:w-1/2 p-10">
          <Tabs value={tab} onValueChange={setTab} className="w-full">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Create Account</TabsTrigger>
            </TabsList>

            {/* Sign In Tab */}
            <TabsContent value="signin">
              <form className="space-y-4">
                <Input type="email" placeholder="your@email.com" />
                <Input type="password" placeholder="Password" />

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" /> Remember me
                  </label>
                  <a href="#" className="text-red-500 hover:underline">
                    Forgot password?
                  </a>
                </div>

                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Sign In
                </Button>

                <p className="text-center text-gray-500 text-sm">or continue with</p>
                <div className="flex gap-4">
                  <Button variant="outline" className="w-1/2">
                    Google
                  </Button>
                  <Button variant="outline" className="w-1/2">
                    Facebook
                  </Button>
                </div>
              </form>
            </TabsContent>

            {/* Sign Up Tab */}
            <TabsContent value="signup">
              <form className="space-y-4">
                <Input type="text" placeholder="Full Name" />
                <Input type="email" placeholder="Email Address" />
                <Input type="password" placeholder="Password" />
                <Input type="password" placeholder="Confirm Password" />

                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <p className="text-center text-xs text-gray-500 mt-8">
            © 2025 Kampo Ibayo. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}

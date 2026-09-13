"use client";

import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle admin authentication logic here
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-[#FDFBF7] to-[#F5EBE1] p-4 text-[#3E2723]">
      {/* Login Card Container */}
      <div className="flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#E8D8C8] bg-white shadow-xl">
        {/* Top Branding / Header Area */}
        <div className="relative overflow-hidden bg-[#4E342E] p-8 text-center">
          <div className="pointer-events-none absolute inset-0 bg-black/5"></div>

          <div className="relative z-10">
            {/* Elysium Logo Placeholder */}
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D7CCC8] text-2xl font-bold tracking-wider text-[#4E342E] shadow-inner font-serif">
              E
            </div>
            <h1 className="text-2xl font-semibold tracking-wide text-[#FDFBF7]">
              ELYSIUM
            </h1>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#D7CCC8]">
              Admin Portal
            </p>
          </div>
        </div>

        {/* Form Area */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-6 bg-[#FDFBF7]/40 p-8"
        >
          {/* Welcome Message */}
          <div className="mb-2 text-center">
            <h2 className="text-lg font-medium text-[#4E342E]">Welcome Back</h2>
            <p className="text-sm text-[#8D6E63]">
              Please enter your administrative credentials
            </p>
          </div>

          {/* Email Input Field Group */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5D4037]"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@elysium.com"
              className="w-full rounded-lg border border-[#D7CCC8] bg-[#FDFBF7] px-4 py-3 text-sm text-[#3E2723] placeholder-[#A1887F] transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#6D4C41]"
            />
          </div>

          {/* Password Input Field Group */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5D4037]"
              >
                Password
              </label>
              <a
                href="#"
                className="text-xs text-[#8D6E63] transition-colors duration-150 hover:text-[#4E342E] hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-[#D7CCC8] bg-[#FDFBF7] px-4 py-3 text-sm text-[#3E2723] placeholder-[#A1887F] transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#6D4C41]"
            />
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember-me"
              name="remember-me"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 cursor-pointer rounded border-[#D7CCC8] bg-[#FDFBF7] text-[#4E342E] focus:ring-[#6D4C41]"
            />
            <label
              htmlFor="remember-me"
              className="ml-2 block cursor-pointer select-none text-sm text-[#5D4037]"
            >
              Keep me authenticated
            </label>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#5D4037] p-3 text-sm font-medium uppercase tracking-wide text-[#FDFBF7] shadow-md transition-all duration-150 hover:bg-[#4E342E] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#8D6E63] focus:ring-offset-2"
          >
            Sign In to Dashboard
          </button>
        </form>

        {/* Footer Branding */}
        <div className="border-t border-[#E8D8C8] bg-[#F5EBE1] px-8 py-4 text-center text-xs text-[#A1887F]">
          Protected Environment &copy; {new Date().getFullYear()} Elysium Inc.
          All rights reserved.
        </div>
      </div>
    </div>
  );
}

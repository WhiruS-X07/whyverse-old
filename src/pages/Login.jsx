import React from "react";
import AnimatedBackground from "../components/AnimatedBackground";

const Login = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl shadow-[0_0_80px_rgba(239,93,18,0.25)]">
        {/* Logo */}
        <h1 className="mb-2 text-center text-4xl font-black text-white">
          Why<span className="text-[#EF5D12]">Verse</span>
        </h1>

        <p className="mb-8 text-center text-zinc-400">
          Welcome back! Sign in to continue.
        </p>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block text-sm text-zinc-300">Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-[#EF5D12] focus:ring-2 focus:ring-[#EF5D12]/20"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="mb-2 block text-sm text-zinc-300">Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-[#EF5D12] focus:ring-2 focus:ring-[#EF5D12]/20"
          />
        </div>

        {/* Login Button */}
        <button className="w-full rounded-xl bg-[#EF5D12] py-4 font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-orange-500">
          Login
        </button>

        {/* Divider */}
        <div className="my-8 flex items-center">
          <div className="h-px flex-1 bg-white/10" />
          <span className="mx-4 text-sm text-zinc-500">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Google Button */}
        <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-4 text-white transition hover:border-[#EF5D12] hover:bg-white/10">
          <svg
            className="h-5 w-5"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFC107"
              d="M43.6 20H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-4z"
            />
            <path
              fill="#FF3D00"
              d="M6.3 14.7l6.6 4.8C14.7 15.2 18.9 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.2 0 10-2 13.6-5.3l-6.3-5.2C29.3 35.1 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.4 39.6 16.1 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.6 20H42V20H24v8h11.3c-1.1 3.2-3.4 5.6-6.4 7.1l6.3 5.2C39.9 36.5 44 30.8 44 24c0-1.3-.1-2.7-.4-4z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Register Link */}
        <p className="mt-8 text-center text-sm text-zinc-400">
          Don't have an account?{" "}
          <span className="cursor-pointer font-semibold text-[#EF5D12] hover:underline">
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

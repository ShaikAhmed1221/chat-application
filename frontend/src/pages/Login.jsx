import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import { useDispatch } from "react-redux";
import { setSelectedUser, setUserData } from "../redux/userSlice";

// ─────────────────────────────────────────────────────────────────────────────
// SETUP REQUIRED — add to your index.html <head>:
//   <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
//
// Add to your global CSS (index.css or App.css):
//   @keyframes fadeUp {
//     from { opacity: 0; transform: translateY(28px); }
//     to   { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes floatBubble {
//     0%, 100% { transform: translateY(0) scale(1); }
//     50%       { transform: translateY(-14px) scale(1.03); }
//   }
//   @keyframes shimmer {
//     0%   { background-position: 200% center; }
//     100% { background-position: -200% center; }
//   }
//   .animate-fadeUp    { animation: fadeUp 0.55s cubic-bezier(.22,1,.36,1) both; }
//   .animate-float     { animation: floatBubble 6s ease-in-out infinite; }
//   .shimmer-bar       { background: linear-gradient(90deg,#34d399,#06b6d4,#34d399);
//                        background-size: 200%; animation: shimmer 3s linear infinite; }
// ─────────────────────────────────────────────────────────────────────────────

function EyeIcon({ open }) {
  return open ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-[18px] h-[18px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
      />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-[18px] h-[18px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function DecorBubbles() {
  const bubbles = [
    { size: "w-16 h-8", top: "10%", left: "6%", delay: "0s", dur: "6s" },
    { size: "w-24 h-7", top: "28%", left: "74%", delay: "1.4s", dur: "7s" },
    { size: "w-10 h-7", top: "62%", left: "12%", delay: "2.7s", dur: "5s" },
    { size: "w-20 h-7", top: "78%", left: "66%", delay: "0.9s", dur: "8s" },
    { size: "w-8 h-6", top: "47%", left: "89%", delay: "2.1s", dur: "6.5s" },
  ];
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Ambient glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-500 opacity-[0.06] blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-cyan-400 opacity-[0.06] blur-3xl" />
      {/* Floating shapes */}
      {bubbles.map((b, i) => (
        <div
          key={i}
          className={`absolute ${b.size} bg-emerald-400 rounded-2xl opacity-[0.07]`}
          style={{
            top: b.top,
            left: b.left,
            animation: `floatBubble ${b.dur} ease-in-out ${b.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      dispatch(setSelectedUser(null));
      navigate("/");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);
      setErr(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-gray-950 flex items-center justify-center px-4 relative"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <DecorBubbles />

      <div className="relative w-full max-w-[420px] animate-fadeUp">
        {/* Outer glow ring */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-emerald-500/40 via-cyan-500/20 to-transparent blur-xl opacity-70 pointer-events-none" />

        {/* Card */}
        <div className="relative bg-[#0f1723]/90 backdrop-blur-2xl border border-white/[0.07] rounded-3xl shadow-2xl shadow-black/70 overflow-hidden">
          {/* Shimmer top bar */}
          <div className="h-[3px] w-full shimmer-bar" />

          <div className="px-8 pt-8 pb-9">
            {/* ── Brand ── */}
            <div className="flex items-center gap-3 mb-8">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 rounded-xl bg-emerald-400 blur-md opacity-30" />
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-gray-950"
                    fill="currentColor"
                  >
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                  </svg>
                </div>
              </div>
              <span className="text-[26px] font-extrabold tracking-[-0.04em] text-white select-none">
                zync
              </span>
            </div>

            {/* ── Headline ── */}
            <div className="mb-7">
              <h1 className="text-[28px] font-bold text-white leading-tight tracking-tight">
                Welcome back
              </h1>
              <p className="text-gray-500 text-sm mt-1 font-light">
                Sign in to continue your conversations.
              </p>
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              {/* Email field */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.1em] mb-1.5">
                  Email address
                </label>
                <div className="relative group">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-emerald-400 transition-colors duration-200">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full h-12 bg-gray-800/50 border border-gray-700/50 rounded-xl pl-10 pr-4 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200
                               focus:border-emerald-500/50 focus:bg-gray-800/80 focus:ring-2 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Password field */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.1em] mb-1.5">
                  Password
                </label>
                <div className="relative group">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-emerald-400 transition-colors duration-200">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>
                  </span>
                  <input
                    type={show ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full h-12 bg-gray-800/50 border border-gray-700/50 rounded-xl pl-10 pr-11 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200
                               focus:border-emerald-500/50 focus:bg-gray-800/80 focus:ring-2 focus:ring-emerald-500/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((p) => !p)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-emerald-400 transition-colors duration-200 p-1 rounded-lg"
                  >
                    <EyeIcon open={show} />
                  </button>
                </div>
              </div>

              {/* Error message */}
              {err && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3">
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {err}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="relative mt-1 w-full h-12 rounded-xl text-sm font-semibold text-gray-950 overflow-hidden
                           transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed group"
                style={{
                  background: "linear-gradient(135deg,#34d399 0%,#06b6d4 100%)",
                }}
              >
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign in
                      <svg
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-gray-800" />
              <span className="text-[11px] font-semibold text-gray-700 uppercase tracking-widest">
                or
              </span>
              <div className="flex-1 h-px bg-gray-800" />
            </div>

            {/* Sign-up link */}
            <p className="text-center text-sm text-gray-500">
              New to Zync?{" "}
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors duration-150 underline underline-offset-2 decoration-emerald-400/30"
              >
                Create an account
              </button>
            </p>
          </div>
        </div>

        {/* Tagline below card */}
        <p className="text-center text-[11px] text-gray-700 mt-5 tracking-wide">
          Real-time conversations — powered by{" "}
          <span className="text-emerald-600 font-semibold">Zync</span>
        </p>
      </div>
    </div>
  );
}

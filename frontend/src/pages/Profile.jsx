import React, { useRef, useState } from "react";
import dp from "../assets/dp.webp";
import { IoCameraOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../main";
import { setUserData } from "../redux/userSlice";

// Requires same global CSS & font as Login.jsx — see Login.jsx comments for setup.

function DecorBubbles() {
  const bubbles = [
    { size: "w-20 h-8", top: "8%", left: "4%", delay: "0s", dur: "7s" },
    { size: "w-14 h-7", top: "20%", left: "80%", delay: "1.6s", dur: "6s" },
    { size: "w-10 h-6", top: "70%", left: "8%", delay: "3s", dur: "5s" },
    { size: "w-24 h-7", top: "85%", left: "65%", delay: "0.7s", dur: "8s" },
    { size: "w-8  h-6", top: "45%", left: "92%", delay: "2.3s", dur: "6.5s" },
  ];
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-500 opacity-[0.06] blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-cyan-400  opacity-[0.06] blur-3xl" />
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

function ReadOnlyField({ icon, value, label }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.1em] mb-1.5">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-700">
          {icon}
        </span>
        <div className="w-full h-12 bg-gray-800/30 border border-gray-700/30 rounded-xl pl-10 pr-4 flex items-center text-gray-600 text-sm select-none cursor-not-allowed">
          {value}
        </div>
        {/* Locked badge */}
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
          <svg
            className="w-3.5 h-3.5 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function Profile() {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(userData.name || "");
  const [frontendImage, setFrontendImage] = useState(userData.image || dp);
  const [backendImage, setBackendImage] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);
  const imageRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (backendImage) formData.append("image", backendImage);
      const result = await axios.put(
        `${serverUrl}/api/user/profile`,
        formData,
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      navigate("/");
    } catch (error) {
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  // Initials fallback
  const initials = (userData?.name || userData?.userName || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className="min-h-screen w-full bg-gray-950 flex items-center justify-center px-4 relative"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <DecorBubbles />

      {/* Back button */}
      <button
        onClick={() => navigate("/")}
        className="fixed top-5 left-5 z-20 flex items-center gap-1.5 text-gray-500 hover:text-emerald-400 transition-colors duration-200 group"
        aria-label="Go back"
      >
        <div className="w-9 h-9 rounded-xl bg-gray-800/60 border border-gray-700/50 flex items-center justify-center group-hover:border-emerald-500/40 group-hover:bg-gray-800 transition-all duration-200">
          <IoIosArrowRoundBack className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium hidden sm:block">Back</span>
      </button>

      <div className="relative w-full max-w-[420px] animate-fadeUp">
        {/* Outer glow */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-emerald-500/30 via-cyan-500/15 to-transparent blur-xl opacity-70 pointer-events-none" />

        {/* Card */}
        <div className="relative bg-[#0f1723]/90 backdrop-blur-2xl border border-white/[0.07] rounded-3xl shadow-2xl shadow-black/70 overflow-hidden">
          {/* Shimmer bar */}
          <div className="h-[3px] w-full shimmer-bar" />

          <div className="px-8 pt-8 pb-9">
            {/* Brand */}
            <div className="flex items-center gap-3 mb-7">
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

            {/* Headline */}
            <div className="mb-7">
              <h1 className="text-[24px] font-bold text-white leading-tight tracking-tight">
                Set up your profile
              </h1>
              <p className="text-gray-500 text-sm mt-1 font-light">
                Add a photo and name so people can find you.
              </p>
            </div>

            {/* ── Avatar picker ── */}
            <div className="flex justify-center mb-7">
              <div className="relative group">
                {/* Glow ring around avatar */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 opacity-40 blur-md group-hover:opacity-60 transition-opacity duration-300" />

                <button
                  type="button"
                  onClick={() => imageRef.current.click()}
                  onMouseEnter={() => setImageHovered(true)}
                  onMouseLeave={() => setImageHovered(false)}
                  className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  aria-label="Change profile picture"
                >
                  <img
                    src={frontendImage}
                    alt="Profile"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div
                    className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1 transition-opacity duration-200 ${imageHovered ? "opacity-100" : "opacity-0"}`}
                  >
                    <IoCameraOutline className="w-6 h-6 text-white" />
                    <span className="text-white text-[10px] font-semibold tracking-wide">
                      CHANGE
                    </span>
                  </div>
                </button>

                {/* Green dot indicator */}
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-gray-950 shadow-lg" />
              </div>
            </div>

            {/* Initials hint */}
            <p className="text-center text-xs text-gray-600 -mt-4 mb-6">
              Click avatar to upload a photo
            </p>

            {/* ── Form ── */}
            <form onSubmit={handleProfile} className="flex flex-col gap-4">
              <input
                type="file"
                accept="image/*"
                ref={imageRef}
                hidden
                onChange={handleImage}
              />

              {/* Display name */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.1em] mb-1.5">
                  Display name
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
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-12 bg-gray-800/50 border border-gray-700/50 rounded-xl pl-10 pr-4 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200 focus:border-emerald-500/50 focus:bg-gray-800/80 focus:ring-2 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Read-only: username */}
              <ReadOnlyField
                label="Username"
                value={userData?.userName}
                icon={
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
                      d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5"
                    />
                  </svg>
                }
              />

              {/* Read-only: email */}
              <ReadOnlyField
                label="Email address"
                value={userData?.email}
                icon={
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
                }
              />

              {/* Save button */}
              <button
                type="submit"
                disabled={saving}
                className="relative mt-2 w-full h-12 rounded-xl text-sm font-semibold text-gray-950 overflow-hidden transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed group"
                style={{
                  background: "linear-gradient(135deg,#34d399 0%,#06b6d4 100%)",
                }}
              >
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
                <span className="relative flex items-center justify-center gap-2">
                  {saving ? (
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
                      Saving…
                    </>
                  ) : (
                    <>
                      Save profile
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
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-center text-[11px] text-gray-700 mt-5 tracking-wide">
          Real-time conversations — powered by{" "}
          <span className="text-emerald-600 font-semibold">Zync</span>
        </p>
      </div>
    </div>
  );
}

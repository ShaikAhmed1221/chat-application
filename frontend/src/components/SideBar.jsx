import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.webp";
import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { BiLogOutCircle } from "react-icons/bi";
import { serverUrl } from "../main";
import axios from "axios";
import {
  setOtherUsers,
  setSearchData,
  setSelectedUser,
  setUserData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function Avatar({ src, isOnline, size = 10, onClick, ring = false }) {
  return (
    <div
      className={`relative flex-shrink-0 ${onClick ? "cursor-pointer" : ""}`}
      onClick={onClick}
      style={{ width: `${size * 4}px`, height: `${size * 4}px` }}
    >
      {ring && (
        <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 opacity-60" />
      )}
      <div
        className={`relative w-full h-full rounded-full overflow-hidden bg-gray-800 ${ring ? "border-2 border-gray-900" : ""}`}
      >
        <img src={src || dp} alt="" className="w-full h-full object-cover" />
      </div>
      {isOnline && (
        <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-gray-900 shadow-lg" />
      )}
    </div>
  );
}

export default function SideBar() {
  const { userData, otherUsers, selectedUser, onlineUsers, searchData } =
    useSelector((state) => state.user);
  const [search, setSearch] = useState(false);
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
      dispatch(setOtherUsers(null));
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/search?query=${input}`,
        { withCredentials: true },
      );
      dispatch(setSearchData(result.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (input) handleSearch();
  }, [input]);

  const onlineOthers =
    otherUsers?.filter((u) => onlineUsers?.includes(u._id)) || [];

  return (
    <div
      className={`lg:w-[30%] w-full h-full flex flex-col bg-[#0b1120] border-r border-white/[0.06] relative overflow-hidden
                  ${!selectedUser ? "flex" : "hidden"} lg:flex`}
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Header ── */}
      <div className="flex-shrink-0 px-5 pt-6 pb-4 bg-[#0d1526] border-b border-white/[0.05]">
        {/* Brand + user row */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-md shadow-emerald-500/20 flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-gray-950"
                fill="currentColor"
              >
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
              </svg>
            </div>
            <span className="text-xl font-extrabold tracking-[-0.04em] text-white">
              zync
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Profile avatar */}
            <button
              onClick={() => navigate("/profile")}
              className="relative group"
              aria-label="Edit profile"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-emerald-500/30 group-hover:ring-emerald-500/60 transition-all duration-200">
                <img
                  src={userData.image || dp}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </button>

            {/* Logout */}
            <button
              onClick={handleLogOut}
              className="w-9 h-9 rounded-xl bg-gray-800/60 border border-gray-700/40 flex items-center justify-center text-gray-500 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
              aria-label="Log out"
            >
              <BiLogOutCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Greeting */}
        <div className="mb-4">
          <p className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-0.5">
            Welcome back
          </p>
          <h2 className="text-lg font-bold text-white tracking-tight">
            {userData.name || userData.userName || "User"} 👋
          </h2>
        </div>

        {/* Search bar */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none">
            <IoIosSearch className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search users…"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setSearch(true);
            }}
            onFocus={() => setSearch(true)}
            className="w-full h-10 bg-gray-800/50 border border-gray-700/50 rounded-xl pl-9 pr-9 text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
          />
          {input && (
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
              onClick={() => {
                setInput("");
                setSearch(false);
              }}
            >
              <RxCross2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ── Search results dropdown ── */}
      {input.length > 0 && (
        <div className="absolute top-[200px] left-0 right-0 z-50 mx-3 bg-[#0d1829] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/60 overflow-hidden max-h-72 overflow-y-auto">
          <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-4 pt-3 pb-1">
            Search results
          </p>
          {searchData?.length === 0 && (
            <p className="text-sm text-gray-600 text-center py-6">
              No users found
            </p>
          )}
          {searchData?.map((user) => (
            <button
              key={user._id}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/[0.04] transition-colors duration-150 text-left"
              onClick={() => {
                dispatch(setSelectedUser(user));
                setInput("");
                setSearch(false);
              }}
            >
              <Avatar
                src={user.image}
                isOnline={onlineUsers?.includes(user._id)}
                size={9}
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user.name || user.userName}
                </p>
                {user.name && (
                  <p className="text-xs text-gray-600 truncate">
                    @{user.userName}
                  </p>
                )}
              </div>
              {onlineUsers?.includes(user._id) && (
                <span className="ml-auto text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full flex-shrink-0">
                  online
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* ── Online now strip ── */}
      {onlineOthers.length > 0 && (
        <div className="flex-shrink-0 px-5 pt-4 pb-2">
          <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-3">
            Online now · {onlineOthers.length}
          </p>
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {onlineOthers.map((user) => (
              <button
                key={user._id}
                className="flex flex-col items-center gap-1.5 flex-shrink-0 group"
                onClick={() => dispatch(setSelectedUser(user))}
              >
                <Avatar src={user.image} isOnline size={11} ring />
                <span className="text-[10px] text-gray-500 group-hover:text-emerald-400 transition-colors duration-150 truncate max-w-[44px] font-medium">
                  {(user.name || user.userName)?.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Divider ── */}
      <div className="mx-5 my-3 h-px bg-white/[0.05]" />

      {/* ── All conversations ── */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1 scrollbar-none">
        <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-2 mb-3">
          All users
        </p>
        {otherUsers?.map((user) => {
          const isOnline = onlineUsers?.includes(user._id);
          const isActive = selectedUser?._id === user._id;
          return (
            <button
              key={user._id}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-left group
                ${
                  isActive
                    ? "bg-emerald-500/10 border border-emerald-500/20"
                    : "hover:bg-white/[0.04] border border-transparent"
                }`}
              onClick={() => dispatch(setSelectedUser(user))}
            >
              <Avatar src={user.image} isOnline={isOnline} size={10} />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold truncate ${isActive ? "text-emerald-400" : "text-gray-200 group-hover:text-white"} transition-colors`}
                >
                  {user.name || user.userName}
                </p>
                {user.name && (
                  <p className="text-xs text-gray-600 truncate">
                    @{user.userName}
                  </p>
                )}
              </div>
              {isOnline && !isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              )}
              {isActive && (
                <svg
                  className="w-4 h-4 text-emerald-500 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              )}
            </button>
          );
        })}

        {(!otherUsers || otherUsers.length === 0) && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gray-800/60 flex items-center justify-center mb-3">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                />
              </svg>
            </div>
            <p className="text-sm text-gray-600 font-medium">No users yet</p>
            <p className="text-xs text-gray-700 mt-1">
              Search to start a conversation
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.webp";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import { RiSendPlane2Fill } from "react-icons/ri";
import EmojiPicker from "emoji-picker-react";
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";
import axios from "axios";
import { serverUrl } from "../main";
import { setMessages } from "../redux/messageSlice";

function MessageArea() {
  let { selectedUser, userData, socket } = useSelector((state) => state.user);
  let dispatch = useDispatch();
  let [showPicker, setShowPicker] = useState(false);
  let [input, setInput] = useState("");
  let [frontendImage, setFrontendImage] = useState(null);
  let [backendImage, setBackendImage] = useState(null);
  let image = useRef();
  let { messages } = useSelector((state) => state.message);

  const handleImage = (e) => {
    let file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.length == 0 && backendImage == null) {
      return;
    }
    try {
      let formData = new FormData();
      formData.append("message", input);
      if (backendImage) {
        formData.append("image", backendImage);
      }
      let result = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true },
      );
      dispatch(setMessages([...messages, result.data]));
      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
    } catch (error) {
      console.log(error);
    }
  };

  const onEmojiClick = (emojiData) => {
    setInput((prevInput) => prevInput + emojiData.emoji);
    setShowPicker(false);
  };

  useEffect(() => {
    socket?.on("newMessage", (mess) => {
      dispatch(setMessages([...messages, mess]));
    });
    return () => socket?.off("newMessage");
  }, [messages, setMessages]);

  return (
    <div
      className={`lg:w-[70%] relative ${selectedUser ? "flex" : "hidden"} lg:flex w-full h-full bg-[#080e1c] border-l border-white/[0.06] overflow-hidden`}
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {selectedUser && (
        <div className="w-full h-[100vh] flex flex-col overflow-hidden items-center">
          {/* ── Header ── */}
          <div className="w-full flex-shrink-0 h-[70px] bg-[#0d1526]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20 flex items-center gap-3 px-5">
            <div
              className="cursor-pointer w-8 h-8 rounded-xl bg-gray-800/60 border border-gray-700/40 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200"
              onClick={() => dispatch(setSelectedUser(null))}
            >
              <IoIosArrowRoundBack className="w-5 h-5" />
            </div>

            {/* Avatar with online dot */}
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white/10 shadow-md">
                <img
                  src={selectedUser?.image || dp}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0d1526]" />
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
              <h1 className="text-sm font-semibold text-white truncate">
                {selectedUser?.name || "user"}
              </h1>
              <p className="text-xs text-emerald-400 font-medium">Online</p>
            </div>

            {/* Right action icons */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gray-800/60 border border-gray-700/40 flex items-center justify-center text-gray-600 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200 cursor-pointer">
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
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-xl bg-gray-800/60 border border-gray-700/40 flex items-center justify-center text-gray-600 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200 cursor-pointer">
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
                    d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* ── Messages list ── */}
          <div className="w-full h-[70%] flex flex-col py-[30px] px-[20px] overflow-auto gap-[20px]">
            {/* Subtle dot-grid background */}
            <div
              className="pointer-events-none fixed inset-0 opacity-[0.018]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #34d399 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {showPicker && (
              <div className="absolute bottom-[120px] left-[20px] z-50 shadow-2xl shadow-black/50 rounded-2xl overflow-hidden">
                <EmojiPicker
                  width={250}
                  height={350}
                  onEmojiClick={onEmojiClick}
                  theme="dark"
                />
              </div>
            )}

            {messages &&
              messages.map((mess) =>
                mess.sender == userData._id ? (
                  <SenderMessage image={mess.image} message={mess.message} />
                ) : (
                  <ReceiverMessage image={mess.image} message={mess.message} />
                ),
              )}
          </div>
        </div>
      )}

      {/* ── Input bar ── */}
      {selectedUser && (
        <div className="w-full lg:w-[70%] h-[100px] fixed bottom-[20px] flex items-center justify-center">
          {/* Image preview */}
          <img
            src={frontendImage}
            alt=""
            className="w-[80px] absolute bottom-[100px] right-[20%] rounded-xl border border-white/10 shadow-lg shadow-black/40"
          />

          <form
            className="w-[95%] lg:w-[70%] h-[56px] bg-[#0d1829] border border-white/[0.08] shadow-xl shadow-black/40 rounded-2xl flex items-center gap-[16px] px-[20px] relative"
            onSubmit={handleSendMessage}
          >
            {/* Emoji */}
            <div onClick={() => setShowPicker((prev) => !prev)}>
              <RiEmojiStickerLine
                className={`w-[22px] h-[22px] cursor-pointer transition-colors duration-150 ${
                  showPicker
                    ? "text-emerald-400"
                    : "text-gray-600 hover:text-gray-400"
                }`}
              />
            </div>

            <input
              type="file"
              accept="image/*"
              ref={image}
              hidden
              onChange={handleImage}
            />

            {/* Text */}
            <input
              type="text"
              className="w-full h-full px-[4px] outline-none border-0 text-[15px] text-white bg-transparent placeholder-gray-600"
              placeholder={`Message ${selectedUser?.name || "user"}…`}
              onChange={(e) => setInput(e.target.value)}
              value={input}
            />

            {/* Image attach */}
            <div onClick={() => image.current.click()}>
              <FaImages className="w-[20px] h-[20px] cursor-pointer text-gray-600 hover:text-gray-400 transition-colors duration-150" />
            </div>

            {/* Send */}
            {(input.length > 0 || backendImage != null) && (
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-md shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-transform duration-150 flex-shrink-0"
              >
                <RiSendPlane2Fill className="w-4 h-4 text-gray-950" />
              </button>
            )}
          </form>
        </div>
      )}

      {/* ── Welcome / empty state ── */}
      {!selectedUser && (
        <div className="w-full h-full flex flex-col justify-center items-center gap-4 text-center px-8">
          <div className="relative mb-2">
            <div className="absolute inset-0 rounded-2xl bg-emerald-400 blur-xl opacity-20" />
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-xl shadow-emerald-500/20">
              <svg
                viewBox="0 0 24 24"
                className="w-8 h-8 text-gray-950"
                fill="currentColor"
              >
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
              </svg>
            </div>
          </div>
          <h1 className="text-[40px] font-extrabold text-white tracking-tight leading-tight">
            Welcome to <span className="text-emerald-400">Zync</span>
          </h1>
          <span className="text-gray-500 text-[16px] font-normal max-w-xs leading-relaxed">
            Select a conversation from the sidebar to start chatting in
            real-time.
          </span>
          <div className="flex gap-1.5 mt-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-emerald-500/40"
                style={{
                  animation: `floatBubble 1.4s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MessageArea;

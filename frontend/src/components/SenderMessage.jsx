import React, { useEffect, useRef } from "react";
import dp from "../assets/dp.webp";
import { useSelector } from "react-redux";

function SenderMessage({ image, message }) {
  const scroll = useRef();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    scroll?.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  return (
    <div ref={scroll} className="flex items-end justify-end gap-2 group">
      {/* Bubble */}
      <div className="flex flex-col items-end gap-1 max-w-[75%]">
        {image && (
          <div className="rounded-2xl rounded-br-sm overflow-hidden shadow-lg shadow-black/30 border border-white/[0.06]">
            <img
              src={image}
              alt="sent"
              className="max-w-[200px] block"
              onLoad={() =>
                scroll?.current?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>
        )}
        {message && (
          <div className="px-4 py-2.5 rounded-2xl rounded-br-sm bg-gradient-to-br from-emerald-500 to-cyan-500 text-gray-950 text-sm font-medium shadow-lg shadow-emerald-500/20 leading-relaxed">
            {message}
          </div>
        )}
        {/* Timestamp placeholder */}
        <span className="text-[10px] text-gray-700 pr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          just now
        </span>
      </div>

      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden ring-2 ring-emerald-500/20 shadow-md">
        <img
          src={userData.image || dp}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default SenderMessage;

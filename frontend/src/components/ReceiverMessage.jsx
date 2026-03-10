import React, { useEffect, useRef } from "react";
import dp from "../assets/dp.webp";
import { useSelector } from "react-redux";

function ReceiverMessage({ image, message }) {
  const scroll = useRef();
  const { selectedUser } = useSelector((state) => state.user);

  useEffect(() => {
    scroll?.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  return (
    <div ref={scroll} className="flex items-end justify-start gap-2 group">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/10 shadow-md">
        <img
          src={selectedUser.image || dp}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bubble */}
      <div className="flex flex-col items-start gap-1 max-w-[75%]">
        {image && (
          <div className="rounded-2xl rounded-bl-sm overflow-hidden shadow-lg shadow-black/30 border border-white/[0.06]">
            <img
              src={image}
              alt="received"
              className="max-w-[200px] block"
              onLoad={() =>
                scroll?.current?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>
        )}
        {message && (
          <div className="px-4 py-2.5 rounded-2xl rounded-bl-sm bg-gray-800/80 border border-white/[0.06] text-gray-200 text-sm font-medium shadow-md leading-relaxed backdrop-blur-sm">
            {message}
          </div>
        )}
        {/* Timestamp placeholder */}
        <span className="text-[10px] text-gray-700 pl-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          just now
        </span>
      </div>
    </div>
  );
}

export default ReceiverMessage;

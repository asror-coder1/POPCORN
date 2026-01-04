import { useState } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";

function Header() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`rounded-xl px-6 py-4 flex items-center justify-between transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-r from-gray-800 to-gray-900 text-white"
          : "bg-gradient-to-r from-purple-600 to-indigo-600 text-black"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-6xl">{isDark ? "🎬" : "🍿"}</span>
        <h1
          className={`font-semibold text-lg text-[24px] transition-colors duration-500 ${
            isDark ? "text-white" : "text-white"
          }`}
        >
          usePopcorn
        </h1>
      </div>

      <input
        type="text"
        placeholder="Enter your movie name..."
        className={`px-4 py-2 rounded-lg outline-none w-1/3 text-[18px] transition-colors duration-500 ${
          isDark
            ? "bg-gray-700 text-white placeholder-white/50"
            : "bg-purple-500/40 text-white placeholder-white/70"
        }`}
      />

      <span
        className={`text-sm opacity-80 text-[20px] transition-colors duration-500 ${
          isDark ? "text-gray-300" : "text-white"
        }`}
      >
        Found 10 results
      </span>

      <button
        onClick={() => setIsDark(!isDark)}
        className={`text-2xl px-3 py-2 rounded-full transition-all duration-300 transform hover:scale-110 ${
          isDark ? "bg-white text-black" : "bg-black text-yellow-300"
        }`}
      >
        {isDark ? <BsSunFill /> : <BsMoonFill />}
      </button>
    </div>
  );
}

export default Header;

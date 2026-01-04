import malika from ".././././../assets/1702027340_1702027313.jpg";
import avatar from ".././././../assets/avatar-3.jpg";

function WatchedList() {
  return (
    <div className="bg-[#2a2d36] rounded-xl p-4 font-medium">
      <div className="hover:bg-white/5 transition rounded-lg p-4 mb-3">
        <h2 className="font-semibold mb-4">MOVIES YOU WATCHED</h2>

        <div className="flex gap-6 mt-3 text-sm">
          <div className="flex gap-[10px]">
            <span className=" mt-[2px]  text-xl md:text-2xl lg:text-3xl   font-bold   text-gray-700 dark:text-gray-300   hover:text-cyan-400 dark:hover:text-cyan-500   transition-colors duration-300 cursor-pointer">
              #{" "}
            </span>
            <p className="text-sm opacity-70">
              2 <br /> movies
            </p>
          </div>
          <div className="flex gap-[50px] mt-[10px]">
            <span>⭐ 6.15</span>
            <span>🌟 7.50</span>
          </div>
          <div className="flex gap-[5px]">
            <span className="mt-[10px] ">⏳</span>
            <span>
              {" "}
              80 <br /> min
            </span>
          </div>
        </div>
        <div className="w-full flex justify-end">
          <button className="cursor-pointer mt-[-95px] w-8 h-8 flex items-center justify-center rounded-full bg-black shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-300 text-5xl text-white">
            <span className="mt-[-12px]">-</span>
          </button>
        </div>
      </div>

      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] mt-[-27px] rounded" />

      <div className="flex gap-[20px] px-4 p-2 rounded-lg hover:bg-white/5 transition mt-[24px]">
        <img
          src={malika}
          alt="Movie Poster"
          className="w-10 h-14 rounded object-cover"
        />
        <div className="">
          <h3 className="">Yangi Yil Malikasi.</h3>
          <div className="flex gap-[300px]">
            <div className="gap-[30px]">
              <span className="mr-[30px] opacity-60">⭐ 7.1</span>
              <span className="mr-[30px] opacity-60">🌟 10</span>
              <span className="opacity-60">⏳ 70 min</span>
            </div>
            <div className="">
              <button className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 text-white text-lg">
                <span className="-mt-0.5 font-bold">×</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />

      <div className="flex gap-[20px] px-4 p-2 rounded-lg hover:bg-white/5 transition mt-[24px]">
        <img
          src={avatar}
          alt="Movie Poster"
          className="w-10 h-14 rounded object-cover"
        />
        <div className="">
          <h3 className="">Avatar 3.</h3>
          <div className="flex gap-[300px]">
            <div className="gap-[30px]">
              <span className="mr-[30px] opacity-60">⭐ 5.2</span>
              <span className="mr-[30px] opacity-60">🌟 5</span>
              <span className="opacity-60">⏳ 90 min</span>
            </div>
            <div className="">
              <button className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 text-white text-lg">
                <span className="-mt-0.5 font-bold">×</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />
    </div>
  );
}

export default WatchedList;

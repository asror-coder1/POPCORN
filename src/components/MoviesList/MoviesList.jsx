import MoviesItem from "../MoviesItem";

function MoviesList() {
  return (
    <div className="bg-[#2a2d36] rounded-xl p-4 space-y-4 ">
      <div className="flex justify-between">
        <div className="">
          <MoviesItem title="Interstellar" year="🗓 2014" />
        </div>
        <div className="">
          <button className="cursor-pointer mr-[16px] w-8 h-8 flex items-center justify-center rounded-full bg-black shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-300 text-5xl text-white">
            <span className="mt-[-12px]">-</span>
          </button>
        </div>
      </div>
      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />
      <MoviesItem title="The Science of Interstellar" year="🗓 2014" />
      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />
      <MoviesItem title="Interstellar Wars" year="🗓 2016" />
      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />
      <MoviesItem title="Lolita from Interstellar Space" year="🗓 2017" />
      <hr className="border-0 h-0.5 bg-[rgb(192,192,192)] my-4 rounded" />
      <MoviesItem title="Interstellar Wars" year="🗓 2013" />
    </div>
  );
}

export default MoviesList;

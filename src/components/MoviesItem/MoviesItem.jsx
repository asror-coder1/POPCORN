import avatar from '.././././../assets/avatar-3.jpg';
function MoviesItem({ title, year }) {
  return (
    <div className="flex items-center gap-4  p-3 rounded-lg hover:bg-white/5 transition">
      <img src={avatar} alt="Movie Poster" className="w-10 h-14 rounded object-cover" />
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm opacity-60">{year}</p>
      </div>
    </div>
  );
}

export default MoviesItem;

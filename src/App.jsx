import Header from "./components/Header";
import MoviesList from "./components/MoviesList";
import WatchedList from "./components/WatchedList";

function App() {
  return (
    <div className="min-h-screen bg-[#1f222a] text-white p-6">
      <Header />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <MoviesList />
        <WatchedList />
      </div>
    </div>
  );
}

export default App;

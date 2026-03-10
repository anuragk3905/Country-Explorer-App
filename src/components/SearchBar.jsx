function SearchBar({ setQuery }) {
  return (
    <div className="flex justify-center mb-8">
      <div className="relative w-full max-w-md">



        <input
          type="text"
          placeholder="Search countries..."
          autoFocus
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />

      </div>
    </div>
  );
}

export default SearchBar;
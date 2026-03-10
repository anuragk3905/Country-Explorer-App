import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CountryList from "./components/CountryList";

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // fetch countries
  useEffect(() => {
    async function fetchCountries() {
      setLoading(true);
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags"
        );
        const data = await res.json();
        setCountries(data);
        setFilteredCountries(data);
      } catch (err) {
        setError("Failed to fetch countries");
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, []);

  // search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredCountries(filtered);
    }, 400);

    return () => clearTimeout(timer);
  }, [query, countries]);

  return (
    <div className="min-h-screen bg-linear-to-br bg-gray-500 flex items-center justify-center p-6">

      <div className="w-full max-w-6xl bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Country Explorer
          </h1>
          <p className="text-gray-500 mt-2">
            Search and explore countries around the world
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar setQuery={setQuery} />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center mt-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center mt-10">
            <p className="text-red-500 font-semibold">{error}</p>
          </div>
        )}

        {/* Country List */}
        {!loading && !error && (
          <CountryList countries={filteredCountries} />
        )}

      </div>

    </div>
  );
}

export default App;
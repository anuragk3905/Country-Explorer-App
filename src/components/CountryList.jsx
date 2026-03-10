import CountryCard from "./CountryCard";

function CountryList({ countries }) {
  if (countries.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="bg-white shadow-md rounded-xl p-8 text-center">
          <p className="text-lg font-semibold text-gray-700">
            No countries found
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Try searching for another country
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {countries.map((country) => (
        <div
          key={country.name.common}
          className="transform transition duration-300 hover:scale-105"
        >
          <CountryCard country={country} />
        </div>
      ))}
    </div>
  );
}

export default CountryList;
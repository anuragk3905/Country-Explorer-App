function CountryCard({ country }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">

      {/* Flag */}
      <div className="relative">
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="w-full h-40 object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t"></div>
      </div>

      {/* Country Info */}
      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {country.name.common}
        </h2>

        <div className="space-y-1 text-sm text-gray-600">

          <p>
            <span className="font-semibold text-gray-700">Capital:</span>{" "}
            {country.capital ? country.capital[0] : "N/A"}
          </p>

          <p>
            <span className="font-semibold text-gray-700">Population:</span>{" "}
            {country.population.toLocaleString()}
          </p>

          <p>
            <span className="font-semibold text-gray-700">Region:</span>{" "}
            {country.region}
          </p>

        </div>

      </div>
    </div>
  );
}

export default CountryCard;
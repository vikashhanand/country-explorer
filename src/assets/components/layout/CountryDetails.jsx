import React, { useState, useEffect, useTransition } from "react";
import { useParams, NavLink } from "react-router-dom";
import { getAllCountriesData } from "../../../api/postApi";
import { Loading } from "../layout/Loading";

export const CountryDetails = () => {
  const { id } = useParams();
  const [isPending, startTransition] = useTransition();
  const [countryData, setCountryData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    startTransition(async () => {
      try {
        setError(null);
        const res = await getAllCountriesData(id);
        if (res.status === 200 && res.data.length > 0) {
          setCountryData(res.data[0]);
        } else {
          setError("No country found with this name.");
          setCountryData(null);
        }
      } catch (err) {
        setError("Failed to fetch country data.");
        setCountryData(null);
        console.error(err);
      }
    });
  }, [id]);

  if (isPending) return <Loading />;

  if (error) return (
    <div className="container mx-auto p-6 text-red-500">
      <p>{error}</p>
      <NavLink to="/country">
        <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded mt-4 cursor-pointer ">
          Go Back
        </button>
      </NavLink>
    </div>
  );

  if (!countryData) return null;

  return (
    <section className="container mx-auto p-6">
      <div className="bg-gray-800 text-white shadow-lg rounded-lg p-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Country Flag */}
          <img
            src={countryData.flags?.svg}
            alt={countryData.name.common}
            className="w-full h-auto rounded-md shadow-md"
          />
          {/* Country Content */}
          <div className="space-y-4 text-sm">
            <h2 className="text-2xl font-bold">{countryData.name.official}</h2>
            <p>
              <span className="font-semibold">Native Names: </span>
              {countryData.name.nativeName
                ? Object.keys(countryData.name.nativeName)
                    .map(key => countryData.name.nativeName[key].common)
                    .join(", ")
                : "N/A"}
            </p>
            <p>
              <span className="font-semibold">Population: </span>
              {countryData.population?.toLocaleString() || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Region: </span>
              {countryData.region || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Sub Region: </span>
              {countryData.subregion || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Capital: </span>
              {countryData.capital?.join(", ") || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Top Level Domain: </span>
              {countryData.tld?.[0] || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Currencies: </span>
              {countryData.currencies
                ? Object.keys(countryData.currencies)
                    .map(cur => countryData.currencies[cur].name)
                    .join(", ")
                : "N/A"}
            </p>
            <p>
              <span className="font-semibold">Languages: </span>
              {countryData.languages
                ? Object.keys(countryData.languages)
                    .map(key => countryData.languages[key])
                    .join(", ")
                : "N/A"}
            </p>
          </div>
        </div>
        {/* Back Button */}
        <div className="mt-6">
          <NavLink to="/country">
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded transition">
              Go Back
            </button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

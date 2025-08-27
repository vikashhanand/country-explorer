import { useEffect, useState, useTransition } from "react";
import { getAllCountries } from "../../api/postApi"; 
import { CountryCard } from "../components/layout/UI/CountryCard";
import { Loading } from "../components/layout/Loading";
import { SearchFilter } from "../components/layout/UI/SearchFilter";


export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countryData, setCountryData] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getAllCountries();
      setCountryData(res.data);
    });
  }, []);

  if (isPending) return <Loading />;

  const searchCountry = (country) => {
    if (search) {
      return country?.name?.common
        ?.toLowerCase()
        .includes(search.toLowerCase());
    }
    return true; 
  };

  // Region ke hisaab se filter
const filterByRegion = (country) => {
  if (filter === "all" || filter === "") return true; // agar "all" hai toh sab show karo
  return country.region.toLowerCase() === filter.toLowerCase();
};

// Final filter (search + region)
const filteredCountries = countryData.filter(
  (country) => searchCountry(country) && filterByRegion(country)
);



  return (
    <section className="p-4 bg-gray-900">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />

      <ul className="bg-gray-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-white shadow-lg rounded-lg overflow-hidden px-8 py-6">
        {filteredCountries.map((curCountry, index) => (
          <CountryCard key={index} country={curCountry} />
        ))}
      </ul>
    </section>
  );
};

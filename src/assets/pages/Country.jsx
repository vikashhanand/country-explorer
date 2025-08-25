import { useEffect, useState, useTransition } from "react";
import { getAllCountries } from "../../api/postApi"; 
import { CountryCard } from "../components/layout/UI/CountryCard";
import { Loading } from "../components/layout/Loading";


export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countryData, setCountryData] = useState([]);

  useEffect(() => {
    startTransition(async () => {
      const res = await getAllCountries();
      setCountryData(res.data);
    });
  }, []);

  if (isPending) return <Loading />;

  return (
    <section className="p-4 bg-gray-900">
      <ul className="bg-gray-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-white shadow-lg rounded-lg overflow-hidden px-8 py-6">

        {countryData.map((curCountry, index) => (
          <CountryCard key={index} country={curCountry} />
        ))}
      </ul>
    </section>
  );
};

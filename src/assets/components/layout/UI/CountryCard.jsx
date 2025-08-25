import { NavLink } from "react-router-dom";

export const CountryCard = ({country})=>{
  const {name, flags, population, region, capital} = country;
  return <li>
    <div>
      <img src={flags.svg} alt={flags.alt} className="w-full h-auto object-cover" />
      <div>
        <p>{name.common.length>10? name.common.slice(0,10) + "..."  : name.common}</p>
        
        <p>Population: {population}</p>
        <p>Region: {region}</p>
        <p>Capital: {capital}</p>
        <NavLink to={`/country/${name.common}`} className="bg-gray-500 text-white py-1 px-2 rounded">More Info</NavLink>
      </div>
    </div>
  </li>;
};
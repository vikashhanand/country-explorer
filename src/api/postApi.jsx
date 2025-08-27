import axios from 'axios';

const api = axios.create({
  baseURL: 'https://restcountries.com/v3.1',
});

export const getAllCountries = () =>{
  return api.get('/all?fields=name,population,region,flags,capital');
};
export const getAllCountriesData = (name) =>{
  return api.get(`/name/${name}?fullText=true&fields=name,population,region,flags,capital`);
};

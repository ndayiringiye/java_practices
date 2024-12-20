import { useEffect, useState } from "react";

const SelectCountry = () => {
  const [countries, setCountries ] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("Burundi");
  
  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch("https://restcountries.com/v3.1/all");
      const data = await res.json();
      console.log(data);
      setCountries(data);
    }

    fetchCountries();
  }, []);
  return (
    <form className="max-w-sm mx-auto">
      <div className="mb-5">
        <select 
          name="" 
          id="" 
          className="w-1/2 border-2 border-blue-400"
          onChange={e => setSelectedCountry(e.target.value)}
        >
         {
          countries && countries.map(country => (
            <option key={country.name.common} value={country.name.common}>{country.name.common}</option>
          ))
         }
        </select>

        <div className="bg-gray-500 text-gray-50">
          You are from <span className="text-sky-400">{ selectedCountry }</span>!
        </div>
      </div>
    </form>

  )
}

export default SelectCountry
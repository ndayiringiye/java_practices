import { useEffect, useState } from "react";

const RenderingAge = () => {
  const [countries, setCountries] = useState(null
  );


useEffect(() =>{
  handleCounteries()
  
}, [])
  const URL = "https://restcountries.com/v3.1/all"
    const handleCounteries = async () => {
      const response = await fetch(URL);
      const data = await response.json();
      setCountries(data)
      console.log(data)

     
    }
  
    
  
  
  
    return (
      <div className="bg-blue-300">
      <div className="grid grid-cols-4 gap-4 w-11/12 mx-auto bg-blue-300 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        { countries && countries.map(country =>(
          <div className="border border-green-800 my-4 py-6 px-3 ">
            <div className="py-2">
            <h1> <span>country name :</span>  {country.name.common}</h1>
          <p> <span>population :</span>  {country.population}</p>
          <p><span>capital city :</span> {country.capital}</p>
            </div>
          
          <img src={country.flags.png} alt={country.alt} className="h-60"/>

          </div>
          
        ))}
      </div>
    
      </div>
    )
  }
  
export default RenderingAge
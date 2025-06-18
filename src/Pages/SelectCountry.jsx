import { useEffect, useState } from "react";
import { Globe, MapPin, ChevronDown, Search, X } from "lucide-react";

const SelectCountry = () => {
  const [countries, setCountries] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("Burundi");
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCountries, setFilteredCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch("https://restcountries.com/v3.1/all");
        const data = await res.json();
        // Sort countries alphabetically
        const sortedCountries = data.sort((a, b) => 
          a.name.common.localeCompare(b.name.common)
        );
        setCountries(sortedCountries);
        setFilteredCountries(sortedCountries);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Filter countries based on search term
  useEffect(() => {
    if (!countries) return;
    
    const filtered = countries.filter(country =>
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);

  const handleCountrySelect = (countryName) => {
    setSelectedCountry(countryName);
    setIsOpen(false);
    setSearchTerm("");
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  const selectedCountryData = countries?.find(
    country => country.name.common === selectedCountry
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Country Selector
          </h1>
          <p className="text-gray-600">
            Choose your country from the list below
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Country
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-left text-gray-800 font-medium shadow-sm hover:border-gray-300 flex items-center justify-between"
                  disabled={loading}
                >
                  <span>{loading ? "Loading..." : selectedCountry}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                {isOpen && !loading && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden">
                    <div className="p-3 border-b border-gray-100">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search countries..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                        />
                        {searchTerm && (
                          <button
                            onClick={clearSearch}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                      {filteredCountries.length > 0 ? (
                        filteredCountries.map((country) => (
                          <button
                            key={country.name.common}
                            onClick={() => handleCountrySelect(country.name.common)}
                            className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors duration-150 flex items-center space-x-3 ${
                              selectedCountry === country.name.common ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
                            }`}
                          >
                            <span className="text-xl">{country.flag}</span>
                            <span className="font-medium">{country.name.common}</span>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-6 text-center text-gray-500">
                          <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                          <p>No countries found</p>
                          <p className="text-sm">Try adjusting your search</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            {!loading && selectedCountryData && (
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex items-center space-x-3 mb-3">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">Your Selection</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-blue-100 text-sm">Country</p>
                    <p className="text-xl font-bold">{selectedCountry}</p>
                  </div>
                  
                  {selectedCountryData.flag && (
                    <div className="flex items-center space-x-2">
                      <span className="text-3xl">{selectedCountryData.flag}</span>
                      <div>
                        <p className="text-blue-100 text-sm">Flag</p>
                        <p className="font-medium">{selectedCountryData.name.common}</p>
                      </div>
                    </div>
                  )}
                  
                  {selectedCountryData.capital && (
                    <div>
                      <p className="text-blue-100 text-sm">Capital</p>
                      <p className="font-medium">{selectedCountryData.capital[0]}</p>
                    </div>
                  )}
                  
                  {selectedCountryData.region && (
                    <div>
                      <p className="text-blue-100 text-sm">Region</p>
                      <p className="font-medium">{selectedCountryData.region}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-3"></div>
                <p className="text-gray-600">Loading countries...</p>
              </div>
            )}
          </div>
        </div>
        {isOpen && (
          <div 
            className="fixed inset-0 z-5" 
            onClick={() => setIsOpen(false)}
          />
        )}

        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            Powered by REST Countries API
          </p>
        </div>
      </div>
    </div>
  );
};

export default SelectCountry;
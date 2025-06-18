import { useState } from "react";
import { Globe, MapPin, ChevronDown, Search, X, Code, Laptop, User, Star } from "lucide-react";

// SelectCountry Component (embedded for completeness)
const SelectCountry = () => {
  const [countries, setCountries] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("Burundi");
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCountries, setFilteredCountries] = useState([]);

  useState(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch("https://restcountries.com/v3.1/all");
        const data = await res.json();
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

  useState(() => {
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
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Country Selector</h3>
            <p className="text-white/70 text-sm">Where are you from?</p>
          </div>

          <div className="space-y-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-left text-white font-medium shadow-sm hover:bg-white/20 transition-all duration-200 flex items-center justify-between backdrop-blur-sm"
                disabled={loading}
              >
                <span>{loading ? "Loading..." : selectedCountry}</span>
                <ChevronDown className={`w-5 h-5 text-white/70 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && !loading && (
                <div className="absolute z-10 w-full mt-2 bg-white/95 backdrop-blur-md border border-white/30 rounded-xl shadow-xl max-h-80 overflow-hidden">
                  <div className="p-3 border-b border-gray-200">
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
                        <button onClick={clearSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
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
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {!loading && selectedCountryData && (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="flex items-center space-x-3 text-white">
                <MapPin className="w-4 h-4" />
                <span className="text-sm opacity-80">You're from</span>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-2xl">{selectedCountryData.flag}</span>
                <span className="text-lg font-bold text-white">{selectedCountry}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-5" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full mb-8 shadow-2xl">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="space-y-4 mb-8">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  David
                </span>
              </h1>
              <div className="flex items-center justify-center space-x-3">
                <Code className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl md:text-3xl font-semibold text-blue-400">
                  Full Stack Developer
                </h2>
                <Laptop className="w-6 h-6 text-blue-400" />
              </div>
            </div>

            <div className="max-w-3xl mx-auto mb-12">
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                Passionate developer crafting digital experiences with modern technologies. 
                I specialize in building scalable web applications, beautiful user interfaces, 
                and robust backend systems. Always learning, always growing, always coding.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Code className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">Frontend</h3>
                <p className="text-white/70 text-sm">React, Vue, TypeScript</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-emerald-400/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Laptop className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">Backend</h3>
                <p className="text-white/70 text-sm">Node.js, Python, APIs</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Star className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">Design</h3>
                <p className="text-white/70 text-sm">UI/UX, Responsive</p>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Connect With Me</h2>
              <p className="text-white/70 text-lg">Let me know where you're from!</p>
            </div>
            <SelectCountry />
          </div>
        </div>
        <div className="border-t border-white/10 py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-white/60">© 2025 David. Crafted with passion and code.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
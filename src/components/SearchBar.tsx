import { useEffect, useRef, useState } from "react";
import { getCities, type City } from "../api/geocode";
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";

export default function SearchBar({
  setCity,
  setIsError,
}: {
  setCity: (city: City) => void;
  setIsError: (val: boolean) => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const searchTermRef = useRef<String>(searchTerm);

  useEffect(() => {
    const fetchCities = async () => {
      if (!searchTerm) {
        setCities([]);
        return;
      }

      setIsLoading(true);
      try {
        const res = await getCities(searchTerm);
        if (searchTermRef.current !== searchTerm) return;
        setCities(res);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    const to = setTimeout(() => {
      fetchCities();
    }, 300);
    return () => clearTimeout(to);
  }, [searchTerm]);

  const handleSubmit = (city: City | null) => {
    if (!city) return;
    setCity(city);
    setSelectedCity(null);
    setSearchTerm("");
    setCities([]);
  };

  return (
    <Combobox value={selectedCity} onChange={handleSubmit}>
      <div className="w-full relative">
        <ComboboxInput
          className="pl-10 w-full bg-neutral-800 p-2 rounded-lg font-main placeholder-neutral-200 text-sm"
          placeholder="Search for a place..."
          onChange={(e) => {
            searchTermRef.current = e.target.value;
            setSearchTerm(e.target.value);
          }}
          displayValue={(city: City) => city?.fullName ?? searchTerm}
        />
        <img
          src="src/assets/icon-search.svg"
          className="absolute left-3 top-2 size-4"
        />
        {searchTerm.length >= 3 && (
          <ComboboxOptions className="absolute mt-1 w-full bg-neutral-800 rounded-lg z-10 p-2">
            {isLoading && (
              <div className="p-2 text-neutral-400 animate-pulse text-sm cursor-default flex gap-3">
                Search in progress
              </div>
            )}
            {!isLoading &&
              (cities.length > 0 ? (
                cities.map((city) => (
                  <ComboboxOption
                    key={city.id}
                    value={city}
                    className={({ focus }) =>
                      `cursor-pointer p-2 rounded ${
                        focus ? "bg-neutral-700" : ""
                      }`
                    }
                  >
                    {city.fullName}
                  </ComboboxOption>
                ))
              ) : (
                <div className="p-2 text-neutral-400 text-sm cursor-default">
                  No results found
                </div>
              ))}
          </ComboboxOptions>
        )}
      </div>
    </Combobox>
  );
}

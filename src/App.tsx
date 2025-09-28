import { useEffect, useState } from "react";
import DailyCard from "./components/DailyCard";
import HourlyCard from "./components/HourlyCard";
import InfoCard from "./components/InfoCard";
import SearchBar from "./components/SearchBar";
import {
  type CityWeatherData,
  type City,
  getWeatherData,
  StartCity,
} from "./api/geocode";
import {
  getDateFromISO,
  getEmotePath,
  getHourString,
  getWeekdayFromISO,
} from "./utils/daysUtils";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { SettingsOption } from "./components/SettingsOption";
import {
  getPrecipitationImperial,
  getPrecipitationMetric,
  getTempImperial,
  getTempMetric,
  getWindImperial,
  getWindMetric,
} from "./utils/conversions";

function App() {
  const [city, setCity] = useState<City>(StartCity);
  const [cityData, setCityData] = useState<CityWeatherData>();
  const [chosenDay, setChosenDay] = useState<string>();
  const [isImperial, setIsImperial] = useState(false);
  const [speedUnit, setSpeedUnit] = useState<"kmh" | "mph">("kmh");
  const [lengthUnit, setLengthUnit] = useState<"mm" | "in">("mm");
  const [tempUnit, setTempUnit] = useState<"C" | "F">("C");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [errorCounter, setErrorCounter] = useState<number>(0);

  useEffect(() => {
    const fetchWeather = async () => {
      setIsLoading(true);
      try {
        const weatherData = await getWeatherData(city);
        setCityData(weatherData);
        setChosenDay(weatherData.current.time.substring(0, 10));
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [city, errorCounter]);

  const handleUnitChange = () => {
    if (isImperial) {
      setSpeedUnit("kmh");
      setLengthUnit("mm");
      setTempUnit("C");
    } else {
      setSpeedUnit("mph");
      setLengthUnit("in");
      setTempUnit("F");
    }
    setIsImperial(!isImperial);
  };

  return (
    <div className="min-h-full bg-neutral-900 flex justify-center p-4">
      <div className="max-w-5xl flex-1">
        <div className="flex justify-between">
          <img src="/src/assets/logo.svg" className="w-44" />
          <Popover className="relative font-main">
            <PopoverButton
              disabled={isError}
              className="bg-neutral-800 flex items-center gap-2 p-2 px-4 rounded-md font-main font-semibold text-sm hover:cursor-pointer hover:bg-neutral-700"
            >
              <img src="src/assets/icon-units.svg" />
              Units
              <img src="src/assets/icon-dropdown.svg" />
            </PopoverButton>
            <PopoverPanel className="absolute right-0 mt-2 w-50 bg-neutral-800 shadow-lg rounded-md p-2 space-y-2 z-1 border-1 border-neutral-600">
              <button
                onClick={handleUnitChange}
                className="hover:bg-neutral-600 w-full text-left p-2 rounded-md"
              >
                <p className="text-sm">{`Switch to ${
                  isImperial ? "Metric" : "Imperial"
                }`}</p>
              </button>
              <SettingsOption
                label="Temperature"
                value={tempUnit}
                onChange={setTempUnit}
                options={[
                  { label: "Celsius (C°)", value: "C" },
                  { label: "Farenheit (F°)", value: "F" },
                ]}
              />
              <SettingsOption
                label="Wind speed"
                value={speedUnit}
                onChange={setSpeedUnit}
                options={[
                  { label: "km/h", value: "kmh" },
                  { label: "mph", value: "mph" },
                ]}
              />
              <SettingsOption
                label="Precipitation"
                value={lengthUnit}
                onChange={setLengthUnit}
                options={[
                  { label: "Millimeters (mm)", value: "mm" },
                  { label: "Inches (in)", value: "in" },
                ]}
              />
            </PopoverPanel>
          </Popover>
        </div>
        {isError && (
          <div className="flex flex-col items-center gap-3 pt-20">
            <img src="src/assets/icon-error.svg" className="size-8" />
            <h1 className="title text-center text-4xl text-white">
              Something went wrong
            </h1>
            <p className="font-main text-sm text-neutral-400">
              We couldn't connect to the server (API error). Please try again in
              a few moments.
            </p>
            <button
              onClick={(_) => {
                setIsError(false);
                setErrorCounter(errorCounter + 1);
              }}
              className="flex gap-1 bg-neutral-800 p-2 px-4 rounded-md hover:cursor-pointer hover:bg-neutral-700"
            >
              <img className="size-4" src="src/assets/icon-retry.svg" />
              <p className="font-main text-xs">Retry</p>
            </button>
          </div>
        )}
        {!isError && (
          <>
            <h1 className="title text-center text-4xl pt-8 text-white">
              How's the sky looking today?
            </h1>
            <div className="mt-12 mx-auto max-w-md">
              <SearchBar setCity={setCity} setIsError={setIsError} />
            </div>
            <div className="mt-8 md:flex-row flex flex-col gap-4 items-stretch">
              <div className="md:w-2/3">
                <div className="max-w-sm sm:max-w-none mx-auto relative flex items-center">
                  {isLoading && (
                    <div className="bg-neutral-800 w-full h-55 rounded-xl flex items-center justify-center animate-pulse">
                      <p>Loading...</p>
                    </div>
                  )}
                  {!isLoading && (
                    <>
                      <img
                        src="src/assets/bg-today-large.svg"
                        alt="background"
                        className="hidden sm:block w-full"
                      />
                      <img
                        src="src/assets/bg-today-small.svg"
                        alt="background"
                        className="sm:hidden w-full"
                      />
                      <div className="flex justify-between items-center absolute p-3 w-full">
                        <div className="flex flex-col min-w-0">
                          <p className="font-bold text-md font-main">
                            {city.fullName}
                          </p>
                          <p className="font-main text-sm">
                            {getDateFromISO(cityData?.current.time)}
                          </p>
                        </div>
                        <div className="flex items-center shrink-0">
                          <img
                            src={getEmotePath(cityData?.current.weatherCode)}
                            className="size-25"
                          />
                          <p className="font-main text-6xl font-bold italic">
                            {(() => {
                              const temp = cityData?.current.temperature;
                              if (temp === undefined) return "--";
                              return tempUnit === "F"
                                ? getTempImperial(temp)
                                : getTempMetric(temp);
                            })()}
                          </p>
                        </div>
                      </div>{" "}
                    </>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <InfoCard
                    name="Feels like"
                    isLoading={isLoading}
                    value={(() => {
                      const temp = cityData?.current.apparent_temperature;
                      if (temp === undefined) return "--";
                      return tempUnit === "C"
                        ? getTempMetric(temp)
                        : getTempImperial(temp);
                    })()}
                  />
                  <InfoCard
                    name="Humidity"
                    isLoading={isLoading}
                    value={(() => {
                      const humidity = cityData?.current.humidity;
                      if (humidity === undefined) return "--";
                      return `${humidity}%`;
                    })()}
                  />
                  <InfoCard
                    name="Wind"
                    isLoading={isLoading}
                    value={(() => {
                      const wind = cityData?.current.wind;
                      if (wind === undefined) return "--";
                      return speedUnit === "kmh"
                        ? getWindMetric(wind)
                        : getWindImperial(wind);
                    })()}
                  />
                  <InfoCard
                    name="Precipitation"
                    isLoading={isLoading}
                    value={(() => {
                      const precipitation = cityData?.current.precipitation;
                      if (precipitation === undefined) return "--";
                      return lengthUnit === "mm"
                        ? getPrecipitationMetric(precipitation)
                        : getPrecipitationImperial(precipitation);
                    })()}
                  />
                </div>
                <h2 className="font-main font-bold text-md text-white mt-8">
                  Daily forecast
                </h2>
                <div className="grid grid-cols-3 md:grid-cols-7 gap-4 mt-2">
                  {cityData?.daily.map((day, idx) => (
                    <DailyCard
                      key={idx}
                      isLoading={isLoading}
                      day={getWeekdayFromISO(day.time, "short")}
                      iconPath={getEmotePath(day.weatherCode)}
                      high={
                        tempUnit === "F"
                          ? getTempImperial(day.max)
                          : getTempMetric(day.max)
                      }
                      low={
                        tempUnit === "F"
                          ? getTempImperial(day.min)
                          : getTempMetric(day.min)
                      }
                    />
                  ))}
                </div>
              </div>
              <div className="md:w-1/3 md:relative">
                <div className="md:absolute md:inset-0 bg-neutral-800 pb-3 rounded-2xl h-full flex flex-col">
                  <div className="flex justify-between items-center gap-2 p-4">
                    <h2 className="text-white font-bold font-main text-sm">
                      Hourly forecast
                    </h2>
                    <div className="relative flex items-center">
                      <select
                        value={chosenDay ?? ""}
                        disabled={isLoading}
                        onChange={(e) => setChosenDay(e.target.value)}
                        className="bg-neutral-600 text-xs font-semibold p-2 px-3 pr-7 rounded-md cursor-pointer appearance-none"
                      >
                        {isLoading && <option value="">-</option>}
                        {!isLoading &&
                          cityData?.daily.map((day, idx) => (
                            <option key={idx} value={day.time}>
                              {getWeekdayFromISO(day.time, "long")}
                            </option>
                          ))}
                      </select>
                      <img
                        src="src/assets/icon-dropdown.svg"
                        className="absolute right-2"
                        alt="dropdown arrow"
                      />
                    </div>
                  </div>
                  <div className="md:overflow-y-auto flex flex-col gap-3 px-4">
                    {cityData?.hourly
                      .filter((data) => {
                        return data.time.includes(chosenDay ?? "--");
                      })
                      .map((hourData, idx) => (
                        <HourlyCard
                          key={idx}
                          isLoading={isLoading}
                          iconPath={getEmotePath(hourData.weatherCode)}
                          temp={
                            tempUnit === "F"
                              ? getTempImperial(hourData.temperature)
                              : getTempMetric(hourData.temperature)
                          }
                          hour={getHourString(hourData.time)}
                        />
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;

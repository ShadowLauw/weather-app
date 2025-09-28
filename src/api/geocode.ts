export type City = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin?: string;
  fullName: string;
};

export type CityWeatherData = {
  current: {
    time: string;
    temperature: number;
    apparent_temperature: number;
    precipitation: number;
    humidity: number;
    wind: number;
    weatherCode: number;
  };
  daily: {
    time: string;
    min: number;
    max: number;
    weatherCode: number;
  }[];
  hourly: {
    time: string;
    temperature: number;
    weatherCode: number;
  }[];
};

export const StartCity: City = {
  id: 2950159,
  name: "Berlin",
  latitude: 52.52437,
  longitude: 13.41053,
  country: "Deutschland",
  admin: "State of Berlin",
  fullName: "Berlin, State of Berlin, Deutschland",
};

export async function getCities(query: string): Promise<City[]> {
  if (!query || query.length < 3) return [];
  const results = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=4&language=en&format=json`
  );
  if (!results.ok) throw new Error("Api error");

  const json = await results.json();
  if (!("results" in json)) return [];

  return json.results.map(
    (city: any): City => ({
      id: city.id,
      name: city.name,
      latitude: city.latitude,
      longitude: city.longitude,
      country: city.country,
      admin: city.admin1,
      fullName: `${city.name}, ${city.admin1 ? city.admin1 + ", " : ""} ${
        city.country
      }`,
    })
  );
}

export async function getWeatherData(city: City): Promise<CityWeatherData> {
  if (!city) throw new Error("City is undefined");
  const results = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,apparent_temperature,precipitation,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
  );
  if (!results.ok) throw new Error("Api error");

  const json = await results.json();

  const data: CityWeatherData = {
    current: {
      time: json.current.time,
      temperature: Math.round(json.current.temperature_2m),
      weatherCode: json.current.weather_code,
      humidity: json.current.relative_humidity_2m,
      wind: Math.round(json.current.wind_speed_10m),
      precipitation: json.current.precipitation,
      apparent_temperature: Math.round(json.current.apparent_temperature),
    },
    daily: json.daily.time.map((time: string, idx: number) => ({
      time: time,
      min: Math.round(json.daily.temperature_2m_min[idx]),
      max: Math.round(json.daily.temperature_2m_max[idx]),
      weatherCode: json.daily.weather_code[idx],
    })),
    hourly: json.hourly.time.map((time: string, idx: number) => ({
      time,
      temperature: Math.round(json.hourly.temperature_2m[idx]),
      weatherCode: json.hourly.weather_code[idx],
    })),
  };

  return data;
}

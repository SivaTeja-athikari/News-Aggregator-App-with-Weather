import {OPENWEATHER_API_KEY} from '@env';


export interface ForecastItem {
  dt: number;
  temp: number | { day: number; night: number };
  wind_speed: number;
  weather: { main: string; description: string }[];
}

export interface WeatherResponse {
  coord: { lat: number; lon: number };
  name?: string;
  hourly: ForecastItem[];
  daily: ForecastItem[];
}

const getCityName = async (lat: number, lon: number): Promise<string> => {
  try {
    const res = await fetch(
      `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OPENWEATHER_API_KEY}`
    );
    if (!res.ok) return 'Unknown City';
    const data = await res.json();
    return data[0]?.name || 'Unknown City';
  } catch (err) {
    console.error('City fetch error:', err);
    return 'Unknown City';
  }
};

export const getWeatherByCoords = async (
  lat: number,
  lon: number,
  unit: "metric" | "imperial" = "metric"
): Promise<WeatherResponse> => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts,current&units=${unit}&appid=${OPENWEATHER_API_KEY}`
    );

    console.log("Weather fetch response:", res);

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}, Message: ${await res.text()}`);
    }

    const data = await res.json();
    console.log("Weather API data:", data);

    const cityName = await getCityName(lat, lon);

    return {
      coord: { lat, lon },
      name: cityName,
      hourly: Array.isArray(data.hourly) ? data.hourly : [],
      daily: Array.isArray(data.daily) ? data.daily : [],
    };
  } catch (err) {
    console.error("Weather fetch error:", err);
    return { coord: { lat, lon }, name: 'Unknown City', hourly: [], daily: [] };
  }
};

import { useState, useCallback } from 'react';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const useWeather = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [cityInfo, setCityInfo] = useState(null);

  const fetchWeather = useCallback(async (lat, lon, cityName) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${WEATHER_API_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum&timezone=auto`
      );
      
      if (!response.ok) throw new Error('Failed to fetch weather data');
      
      const data = await response.json();
      setWeatherData(data);
      setCityInfo({ name: cityName, lat, lon });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchCity = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${GEO_API_URL}?name=${name}&count=5&language=en&format=json`);
      if (!response.ok) throw new Error('Failed to search city');
      
      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        throw new Error('City not found');
      }
      
      const city = data.results[0];
      await fetchWeather(city.latitude, city.longitude, city.name);
      return data.results;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    weatherData,
    cityInfo,
    fetchWeather,
    searchCity
  };
};

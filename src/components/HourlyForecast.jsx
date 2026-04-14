import React from 'react';
import { getWeatherInfo } from '../utils/weatherUtils';

const HourlyForecast = ({ hourly }) => {
  if (!hourly) return null;

  // Get next 24 hours
  const now = new Date();
  const next24Index = hourly.time.findIndex(t => new Date(t) >= now);
  const next24Hours = hourly.time.slice(next24Index, next24Index + 24);

  return (
    <div className="animate-fade-in">
      <h3 className="text-2xl font-bold mb-6 gradient-text">Hourly Trend</h3>
      <div className="glass p-6 overflow-x-auto">
        <div className="flex gap-8 min-w-max">
          {next24Hours.map((time, i) => {
            const index = next24Index + i;
            const { icon: WeatherIcon, color } = getWeatherInfo(hourly.weather_code[index]);
            const date = new Date(time);
            const hour = date.getHours();

            return (
              <div key={time} className="flex flex-col items-center min-w-[60px]">
                <span className="text-sm font-medium text-text-muted mb-3">
                  {hour === 0 ? 'Midnight' : `${hour}:00`}
                </span>
                <div className={`${color} mb-3`}>
                  <WeatherIcon size={24} />
                </div>
                <span className="text-lg font-bold">
                  {Math.round(hourly.temperature_2m[index])}°
                </span>
                <div className="mt-2 text-[10px] text-accent-secondary opacity-60">
                  {hourly.precipitation_probability[index]}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;

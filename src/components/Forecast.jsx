import React from 'react';
import { getWeatherInfo } from '../utils/weatherUtils';

const Forecast = ({ daily }) => {
  if (!daily) return null;

  return (
    <div className="mb-8 overflow-x-auto pb-4">
      <h3 className="text-2xl font-bold mb-6 gradient-text">7-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 min-w-[800px] md:min-w-0">
        {daily.time.slice(0, 7).map((time, index) => {
          const { icon: WeatherIcon, color } = getWeatherInfo(daily.weather_code[index]);
          const date = new Date(time);
          const isToday = index === 0;

          return (
            <div 
              key={time} 
              className={`glass glass-hover p-4 flex flex-col items-center justify-center text-center animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-sm font-medium text-text-muted mb-2">
                {isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <div className={`${color} mb-3`}>
                <WeatherIcon size={32} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">{Math.round(daily.temperature_2m_max[index])}°</span>
                <span className="text-sm text-text-muted">{Math.round(daily.temperature_2m_min[index])}°</span>
              </div>
              <div className="mt-3 text-[10px] text-accent-primary font-bold uppercase tracking-wider">
                {daily.precipitation_sum[index] > 0 ? `${daily.precipitation_sum[index]}mm` : ''}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;

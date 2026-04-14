import React from 'react';
import { 
  Droplets, 
  Wind, 
  Thermometer, 
  CloudRain,
  Sun,
  Sunrise,
  Sunset
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherUtils';

const WeatherCard = ({ data, city }) => {
  if (!data || !data.current) return null;

  const current = data.current;
  const daily = data.daily;
  const { label, icon: WeatherIcon, color } = getWeatherInfo(current.weather_code);

  return (
    <div className="glass p-8 mb-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-4xl font-bold mb-1">{city?.name || 'Loading...'}</h2>
          <p className="text-text-muted text-lg mb-6">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          
          <div className="flex items-center gap-6">
            <div className={`p-4 rounded-3xl bg-white bg-opacity-5 ${color}`}>
              <WeatherIcon size={64} />
            </div>
            <div>
              <div className="text-7xl font-bold flex items-start">
                {Math.round(current.temperature_2m)}
                <span className="text-3xl text-accent-primary mt-2">°C</span>
              </div>
              <p className="text-xl font-medium mt-1">{label}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <MetricBox icon={Droplets} label="Humidity" value={`${current.relative_humidity_2m}%`} />
          <MetricBox icon={Wind} label="Wind" value={`${current.wind_speed_10m} km/h`} />
          <MetricBox icon={Thermometer} label="Feels Like" value={`${Math.round(current.apparent_temperature)}°C`} />
          <MetricBox icon={CloudRain} label="Precipitation" value={`${current.precipitation}mm`} />
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-glass-border flex flex-wrap gap-8 justify-around md:justify-start">
        <SunTime icon={Sunrise} label="Sunrise" time={new Date(daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
        <SunTime icon={Sunset} label="Sunset" time={new Date(daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
        <MetricBoxInline label="UV Index" value={daily.uv_index_max[0]} />
        <MetricBoxInline label="Pressure" value={`${current.pressure_msl} hPa`} />
      </div>
    </div>
  );
};

const MetricBox = ({ icon: Icon, label, value }) => (
  <div className="glass-hover bg-white bg-opacity-5 rounded-2xl p-4 flex flex-col items-center justify-center text-center min-w-[120px]">
    <Icon size={20} className="text-accent-primary mb-2" />
    <span className="text-sm text-text-muted block">{label}</span>
    <span className="text-lg font-semibold">{value}</span>
  </div>
);

const MetricBoxInline = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-sm text-text-muted">{label}</span>
    <span className="text-lg font-semibold">{value}</span>
  </div>
);

const SunTime = ({ icon: Icon, label, time }) => (
  <div className="flex items-center gap-3">
    <Icon className="text-yellow-400" size={24} />
    <div>
      <span className="text-sm text-text-muted block">{label}</span>
      <span className="text-lg font-semibold">{time}</span>
    </div>
  </div>
);

export default WeatherCard;

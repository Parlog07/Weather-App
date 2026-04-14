import React, { useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import HourlyForecast from './components/HourlyForecast';
import { useWeather } from './hooks/useWeather';
import { CloudLightning, Loader2, AlertCircle } from 'lucide-react';

function App() {
  const { 
    loading, 
    error, 
    weatherData, 
    cityInfo, 
    searchCity 
  } = useWeather();

  // Load default city on mount
  useEffect(() => {
    searchCity('London');
  }, []);

  return (
    <div className="min-h-screen py-10 px-4">
      <header className="flex items-center justify-between mb-12 max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-accent-primary bg-opacity-20">
            <CloudLightning className="text-accent-primary" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SkyCast</h1>
            <p className="text-xs text-text-muted font-medium uppercase tracking-widest">Premium Weather</p>
          </div>
        </div>
        
        <div className="hidden md:block">
          <p className="text-sm text-text-muted">
            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <SearchBar onSearch={searchCity} />

        {loading && !weatherData && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <Loader2 className="animate-spin text-accent-primary mb-4" size={48} />
            <p className="text-lg text-text-muted">Fetching weather data...</p>
          </div>
        )}

        {error && (
          <div className="glass border-red-500/20 bg-red-500/5 p-6 rounded-3xl flex items-center gap-4 mb-8 max-w-xl mx-auto animate-fade-in">
            <AlertCircle className="text-danger" size={24} />
            <p className="text-red-200">{error}</p>
          </div>
        )}

        {weatherData && (
          <div className={`${loading ? 'opacity-50 pointer-events-none' : ''} transition-opacity duration-300`}>
            <WeatherCard data={weatherData} city={cityInfo} />
            <Forecast daily={weatherData.daily} />
            <HourlyForecast hourly={weatherData.hourly} />
          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto mt-20 pt-8 border-t border-glass-border text-center">
        <p className="text-text-muted text-sm">
          Powered by Open-Meteo & Lucide Icons. Designed with ♥
        </p>
      </footer>
    </div>
  );
}

export default App;

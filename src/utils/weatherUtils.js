import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudSnow, 
  CloudDrizzle, 
  CloudFog, 
  Wind,
  CloudSun
} from 'lucide-react';

export const weatherMapping = {
  0: { label: 'Clear Sky', icon: Sun, color: 'text-yellow-400' },
  1: { label: 'Mainly Clear', icon: CloudSun, color: 'text-yellow-200' },
  2: { label: 'Partly Cloudy', icon: CloudSun, color: 'text-gray-300' },
  3: { label: 'Overcast', icon: Cloud, color: 'text-gray-400' },
  45: { label: 'Fog', icon: CloudFog, color: 'text-gray-500' },
  48: { label: 'Deposited Rime Fog', icon: CloudFog, color: 'text-gray-600' },
  51: { label: 'Light Drizzle', icon: CloudDrizzle, color: 'text-blue-300' },
  53: { label: 'Moderate Drizzle', icon: CloudDrizzle, color: 'text-blue-400' },
  55: { label: 'Dense Drizzle', icon: CloudDrizzle, color: 'text-blue-500' },
  56: { label: 'Light Freezing Drizzle', icon: CloudDrizzle, color: 'text-indigo-300' },
  57: { label: 'Dense Freezing Drizzle', icon: CloudDrizzle, color: 'text-indigo-500' },
  61: { label: 'Slight Rain', icon: CloudRain, color: 'text-blue-300' },
  63: { label: 'Moderate Rain', icon: CloudRain, color: 'text-blue-500' },
  65: { label: 'Heavy Rain', icon: CloudRain, color: 'text-blue-700' },
  66: { label: 'Light Freezing Rain', icon: CloudRain, color: 'text-indigo-400' },
  67: { label: 'Heavy Freezing Rain', icon: CloudRain, color: 'text-indigo-600' },
  71: { label: 'Slight Snow Fall', icon: CloudSnow, color: 'text-white' },
  73: { label: 'Moderate Snow Fall', icon: CloudSnow, color: 'text-gray-100' },
  75: { label: 'Heavy Snow Fall', icon: CloudSnow, color: 'text-gray-200' },
  77: { label: 'Snow Grains', icon: CloudSnow, color: 'text-gray-300' },
  80: { label: 'Slight Rain Showers', icon: CloudRain, color: 'text-blue-300' },
  81: { label: 'Moderate Rain Showers', icon: CloudRain, color: 'text-blue-500' },
  82: { label: 'Violent Rain Showers', icon: CloudRain, color: 'text-blue-700' },
  85: { label: 'Slight Snow Showers', icon: CloudSnow, color: 'text-white' },
  86: { label: 'Heavy Snow Showers', icon: CloudSnow, color: 'text-gray-100' },
  95: { label: 'Thunderstorm', icon: CloudLightning, color: 'text-purple-400' },
  96: { label: 'Thunderstorm with Light Hail', icon: CloudLightning, color: 'text-purple-500' },
  99: { label: 'Thunderstorm with Heavy Hail', icon: CloudLightning, color: 'text-purple-700' },
};

export const getWeatherInfo = (code) => {
  return weatherMapping[code] || { label: 'Unknown', icon: Wind, color: 'text-gray-400' };
};

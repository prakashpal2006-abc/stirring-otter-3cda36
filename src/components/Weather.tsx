import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, MapPin, ThermometerSun, CloudRain, Wind, AlertTriangle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface WeatherData {
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    time: string;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
  };
}

const Weather = () => {
  const navigate = useNavigate();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const response = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
        );
        setWeather(response.data);
      } catch (err) {
        console.error(err);
        setError("Could not fetch weather data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.error(err);
          // Fallback to New Delhi coordinates if user denies location
          fetchWeather(28.6139, 77.2090);
          setError("Location access denied. Showing default weather for New Delhi.");
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
    }
  }, []);

  const getWeatherDescription = (code: number) => {
    // WMO Weather interpretation codes
    if (code === 0) return { desc: 'Clear sky', bg: 'bg-blue-400' };
    if (code <= 3) return { desc: 'Partly cloudy', bg: 'bg-gray-400' };
    if (code <= 48) return { desc: 'Foggy', bg: 'bg-gray-500' };
    if (code <= 55) return { desc: 'Drizzle', bg: 'bg-blue-500' };
    if (code <= 65) return { desc: 'Rain', bg: 'bg-blue-600' };
    if (code <= 77) return { desc: 'Snow', bg: 'bg-blue-200' };
    if (code <= 82) return { desc: 'Rain showers', bg: 'bg-blue-700' };
    if (code <= 99) return { desc: 'Thunderstorm', bg: 'bg-purple-600' };
    return { desc: 'Unknown', bg: 'bg-gray-500' };
  };

  const generateFarmingAdvice = (weather: WeatherData) => {
    const temp = weather.current_weather.temperature;
    const rain = weather.daily.precipitation_sum[0];
    
    let advice = [];
    if (temp > 35) {
      advice.push("High temperatures expected. Ensure adequate irrigation to prevent crop heat stress.");
    } else if (temp < 10) {
      advice.push("Low temperatures. Protect sensitive crops from potential frost.");
    } else {
      advice.push("Optimal temperatures for most crop growth.");
    }

    if (rain > 10) {
      advice.push("Heavy rain expected today. Delay pesticide/fertilizer application to avoid wash-off.");
    } else if (rain === 0) {
      advice.push("No rain expected. Continue regular irrigation schedule.");
    }

    return advice;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-10">
      {/* Header */}
      <header className="bg-teal-600 text-white p-4 flex items-center shadow-md">
        <button 
          onClick={() => navigate('/home')} 
          className="p-2 hover:bg-teal-700 rounded-full transition-colors mr-3"
        >
          <ArrowLeft size={24} />
        </button>
        <CloudRain size={24} className="mr-2" />
        <h1 className="font-semibold text-lg">Weather Advisory</h1>
      </header>

      <div className="flex-1 container mx-auto px-4 py-6 max-w-2xl flex flex-col">
        {loading ? (
          <div className="flex flex-col items-center justify-center flex-1 py-20">
            <Loader2 size={48} className="text-teal-500 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Fetching local weather data...</p>
          </div>
        ) : (
          <>
            {error && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg mb-6 flex items-start">
                <AlertTriangle size={20} className="text-amber-500 mr-3 mt-0.5 shrink-0" />
                <p className="text-amber-700 text-sm">{error}</p>
              </div>
            )}

            {weather && (
              <div className="space-y-6">
                {/* Current Weather Card */}
                <div className={`rounded-3xl p-6 text-white shadow-lg ${getWeatherDescription(weather.current_weather.weathercode).bg}`}>
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="flex items-center text-white/90 text-sm font-medium mb-1">
                        <MapPin size={16} className="mr-1" />
                        Current Location
                      </div>
                      <h2 className="text-3xl font-bold">{getWeatherDescription(weather.current_weather.weathercode).desc}</h2>
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between">
                    <div className="text-6xl font-black">
                      {weather.current_weather.temperature}°<span className="text-4xl text-white/80">C</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-white/90 mb-1 flex items-center justify-end">
                        <Wind size={16} className="mr-1" />
                        {weather.current_weather.windspeed} km/h
                      </p>
                      <p className="text-sm text-white/80">
                        H: {weather.daily.temperature_2m_max[0]}° L: {weather.daily.temperature_2m_min[0]}°
                      </p>
                    </div>
                  </div>
                </div>

                {/* Farming Advice Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-teal-100 p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <ThermometerSun className="text-teal-500 mr-2" size={20} />
                    Farming Advisory
                  </h3>
                  <ul className="space-y-3">
                    {generateFarmingAdvice(weather).map((advice, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-teal-500 mt-2 mr-3 shrink-0"></div>
                        <p className="text-gray-600 text-sm leading-relaxed">{advice}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Forecast */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">3-Day Forecast</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((dayOffset) => {
                      const date = new Date(weather.daily.time[dayOffset]);
                      return (
                        <div key={dayOffset} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                          <div className="font-medium text-gray-700 w-24">
                            {date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <CloudRain size={16} className="mr-1 text-blue-400" />
                            {weather.daily.precipitation_sum[dayOffset]} mm
                          </div>
                          <div className="font-medium text-gray-800">
                            {weather.daily.temperature_2m_max[dayOffset]}° <span className="text-gray-400 font-normal">/ {weather.daily.temperature_2m_min[dayOffset]}°</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Weather;
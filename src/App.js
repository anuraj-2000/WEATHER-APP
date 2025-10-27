

import React, { useState } from 'react';
import './App.css';

const API_KEY = 'c22a6856ea4a4fbd88191551252510';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );
      const data = await response.json();

      if (data.error) {
        alert('Failed to fetch weather data');
      } else {
        setWeather(data.current);
      }
    } catch (error) {
      alert('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'black' }}>Weather App</h2>

      <div className="search-panel">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p className="loader">Loading data...</p>}

{weather && (
  <div className="weather-cards">
    <div className="card weather-card">
      <strong>Temperature</strong> {weather.temp_c}°C
    </div>
    <div className="card weather-card">
      <strong>Humidity</strong> {weather.humidity}%
    </div>
    <div className="card weather-card">
      <strong>Condition</strong> {weather.condition.text}
    </div>
    <div className="card weather-card">
      <strong>Wind Speed</strong> {weather.wind_kph} kph
    </div>
  </div>
)}
    
    </div>
  );
}

export default App;
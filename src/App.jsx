import { useState, useEffect, useCallback } from "react";

import SearchBox from "./components/SearchBox";
import ButtonTest from "./components/ButtonTest";
import InfoBox from "./components/InfoBox";
import ForecastBox from "./components/ForecastBox";

import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";

import { getWeather, getForecast } from "./api/WeatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState([]);
  const [searchHistory, setSearchHistory] = useState(() => {
    const savedHistory = localStorage.getItem("searchHistory");

    return savedHistory ? JSON.parse(savedHistory) : [];
  });
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const handleSearch = useCallback(async (city) => {
    setLoading(true);
    try {
      const data = await getWeather(city);
      const forecastData = await getForecast(data);
      setForecast(forecastData);

      setWeather(data);
      setError("");
      const searchItem = {
        name: data.city,
        lat: data.lat,
        lon: data.lon,
      };

      setSearchHistory((previousHistory) =>
        [
          searchItem,
          ...previousHistory.filter((item) => item.name !== searchItem.name),
        ].slice(0, 5),
      );

      setLastUpdated(
        new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      );
    } catch (error) {
      setError(error.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const location = {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          };
          console.log("Current Location:", location);

          const data = await getWeather(location);
          console.log("Location Weather Data:", data);

          const forecastData = await getForecast(data);

          setWeather(data);
          setForecast(forecastData);
          setError("");

          setLastUpdated(
            new Date().toLocaleString("en-IN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true,
            }),
          );
        } catch (error) {
          setError(error.message);
          setWeather(null);
          setForecast([]);
        } finally {
          setLoading(false);
        }
      },

      (error) => {
        console.log("Location Error:", error.code, error.message);

        if (error.code === 1) {
          setError("Location permission denied. Please allow location access.");
        } else if (error.code === 2) {
          setError("Unable to detect your location. Please try again.");
        } else if (error.code === 3) {
          setError("Location request timed out. Please try again.");
        } else {
          setError("Something went wrong while detecting your location.");
        }

        setLoading(false);
      },
    );
  };
  const handleRefresh = () => {
    if (weather) {
      handleSearch({
        lat: weather.lat,
        lon: weather.lon,
        name: weather.city,
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch("Chennai");
    }, 0);

    return () => clearTimeout(timer);
  }, [handleSearch]);
  useEffect(() => {
    localStorage.setItem("searchHistory", JSON.stringify(searchHistory));
  }, [searchHistory]);
  useEffect(() => {
    if (!weather) return;

    const timer = setInterval(
      () => {
        handleSearch({
          lat: weather.lat,
          lon: weather.lon,
          name: weather.city,
        });
      },
      10 * 60 * 1000,
    );

    return () => clearInterval(timer);
 }, [weather, handleSearch]);

  return (
    <div className="weather-card">
      <h1>Weather Application</h1>

      <ButtonTest />

      <SearchBox onSearch={handleSearch} />
      <button
        onClick={handleRefresh}
        disabled={loading || !weather}
        style={{
          marginTop: "10px",
          marginLeft: "10px",
          padding: "10px 18px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#2e7d32",
          color: "white",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        🔄 Refresh Weather
      </button>

      <button
        onClick={handleCurrentLocation}
        style={{
          marginTop: "10px",
          padding: "10px 18px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#1976d2",
          color: "white",
          cursor: "pointer",
        }}
      >
        📍 Detect My Location
      </button>
      {loading && <p style={{ textAlign: "center" }}>Loading weather...</p>}
      {searchHistory.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Recent Searches</h3>
          <button
            onClick={() => {
              setSearchHistory([]);
              localStorage.removeItem("searchHistory");
            }}
            style={{
              padding: "6px 12px",
              border: "none",
              borderRadius: "5px",
              backgroundColor: "#e53935",
              color: "white",
              cursor: "pointer",
              marginBottom: "10px",
            }}
          >
            Clear History
          </button>

          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {searchHistory.map((item, index) => (
              <Chip
                key={index}
                label={item.name}
                onClick={() => handleSearch(item)}
                clickable
                variant="outlined"
                color={weather?.city === item.name ? "primary" : "default"}
                sx={{
                  fontWeight: 600,
                  padding: "5px",
                  fontSize: "14px",
                  "&:hover": {
                    backgroundColor: "#e3f2fd",
                  },
                }}
              />
            ))}
          </div>
        </div>
      )}

      {error && (
        <Alert severity="error" sx={{ marginTop: 2 }}>
          {error.toLowerCase().includes("city not found") ||
          error.toLowerCase().includes("not found")
            ? "City Not Found! Please enter a valid city name."
            : error}
        </Alert>
      )}

      {weather && (
        <>
          <InfoBox info={weather} forecast={forecast} />

          <div
            style={{
              textAlign: "center",
              marginTop: "15px",
              padding: "10px",
              backgroundColor: "#e3f2fd",
              borderRadius: "10px",
              color: "#173b70",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            🕒 Last Updated: {lastUpdated}
          </div>
          <ForecastBox forecast={forecast} />
        </>
      )}
    </div>
  );
}
<footer
  style={{
    marginTop: "30px",
    padding: "15px",
    textAlign: "center",
    color: "#666",
    fontSize: "13px",
    borderTop: "1px solid #ddd",
  }}
>
  <p>Weather Application © 2026</p>
  <p>Powered by OpenWeatherMap API</p>
  <p>Built with React and Material UI</p>
</footer>;
<button
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  style={{
    display: "block",
    margin: "15px auto",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#1976d2",
    color: "white",
    cursor: "pointer",
  }}
>
  ⬆ Back to Top
</button>;
export default App;

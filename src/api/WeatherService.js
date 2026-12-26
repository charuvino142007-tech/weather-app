const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// Get Indian cities from the dataset

// Get Weather Information
export const getWeather = async (city) => {
  try {
    let weatherURL;

    if (typeof city === "object" && city !== null) {
      weatherURL = `${BASE_URL}?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric`;
    } else {
      const searchCity = city.trim().includes(",")
        ? city.trim()
        : `${city.trim()},IN`;

      weatherURL = `${BASE_URL}?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`;
    }

    const response = await fetch(weatherURL);
    const jsonResponse = await response.json();

    if (!response.ok) {
      throw new Error(jsonResponse.message || "Weather data not found");
    }

    const weatherData = {
      city:
        typeof city === "object" && city !== null && city.name
          ? city.name
          : jsonResponse.name,

      country: jsonResponse.sys.country,
      sunrise: jsonResponse.sys.sunrise,
      sunset: jsonResponse.sys.sunset,
      timezone: jsonResponse.timezone,
      temperature: jsonResponse.main.temp,
      feelsLike: jsonResponse.main.feels_like,
      minTemperature: jsonResponse.main.temp_min,
      maxTemperature: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      pressure: jsonResponse.main.pressure,
      windSpeed: jsonResponse.wind.speed,
      visibility: jsonResponse.visibility / 1000,
      description: jsonResponse.weather[0].description,

      lat: jsonResponse.coord.lat,
      lon: jsonResponse.coord.lon,
    };

    return weatherData;
  } catch (error) {
    console.log("Weather API Error:", error);
    throw error;
  }
};

// Get City Suggestions - Whole India
export const getCitySuggestions = async (searchText) => {
  try {
    const { City, State } = await import("country-state-city");
    const indianCities = City.getCitiesOfCountry("IN") || [];
    const searchValue = searchText.trim().toLowerCase();

    if (searchValue.length < 1) {
      return [];
    }

    const matchingCities = indianCities
      .filter((place) => {
        const stateDetails = State.getStateByCodeAndCountry(
          place.stateCode,
          "IN",
        );

        const cityMatches = place.name.toLowerCase().startsWith(searchValue);

        const stateMatches = stateDetails
          ? stateDetails.name.toLowerCase().startsWith(searchValue)
          : false;

        return cityMatches || stateMatches;
      })
      .map((place) => {
        const stateDetails = State.getStateByCodeAndCountry(
          place.stateCode,
          "IN",
        );

        return {
          name: place.name,
          state: stateDetails ? stateDetails.name : "",
          country: "IN",
          lat: Number(place.latitude),
          lon: Number(place.longitude),
          label: `${place.name}, ${stateDetails ? stateDetails.name : ""}, IN`,
        };
      })

      .sort((a, b) => {
        const aExact = a.name.toLowerCase() === searchValue;
        const bExact = b.name.toLowerCase() === searchValue;

        const aStateMatch = a.state.toLowerCase().startsWith(searchValue);
        const bStateMatch = b.state.toLowerCase().startsWith(searchValue);

        const importantCities = {
          Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
          "Tamil Nadu": [
            "Chennai",
            "Coimbatore",
            "Madurai",
            "Tiruchirappalli",
            "Salem",
          ],
          Karnataka: ["Bengaluru", "Mysuru", "Mangaluru"],
          Maharashtra: ["Mumbai", "Pune", "Nagpur"],
          Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
        };

        const aPriority = importantCities[a.state]?.indexOf(a.name) ?? -1;
        const bPriority = importantCities[b.state]?.indexOf(b.name) ?? -1;

        return (
          Number(bExact) - Number(aExact) ||
          Number(bStateMatch) - Number(aStateMatch) ||
          (aPriority === -1 ? 999 : aPriority) -
            (bPriority === -1 ? 999 : bPriority) ||
          a.name.localeCompare(b.name)
        );
      })

      .slice(0, 10);

    return matchingCities;
  } catch (error) {
    console.log("City Suggestion Error:", error);
    return [];
  }
};

// Get 5 Day Weather Forecast
export const getForecast = async (city) => {
  try {
    const response = await fetch(
      `${FORECAST_URL}?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric`,
    );

    const jsonResponse = await response.json();

    if (!response.ok) {
      throw new Error(jsonResponse.message || "Forecast data not found");
    }

    return jsonResponse.list;
  } catch (error) {
    console.log("Forecast API Error:", error);
    throw error;
  }
};

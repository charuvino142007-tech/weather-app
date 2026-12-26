# Weather Application

## Project Overview

A responsive Weather Application built using React and Material UI that allows users to search for cities and view current weather conditions and a 5-day forecast.

The application uses the OpenWeatherMap API to retrieve real-time weather information.

## Technologies Used

- React.js
- Vite
- JavaScript
- Material UI (MUI)
- CSS
- OpenWeatherMap API
- Country-State-City
- Browser Geolocation API
- Local Storage

## Features

- Search weather by city name.
- City autocomplete suggestions for Indian cities.
- Detect current location.
- Display current weather conditions.
- View 5-day weather forecasts.
- Switch between Celsius and Fahrenheit.
- View humidity, wind speed, pressure and visibility.
- Display sunrise and sunset times.
- Save and access recent search history.
- Refresh weather manually.
- Automatically refresh weather periodically.
- Responsive user interface.
- Loading indicators and error handling.

## Project Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd WeatherApp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add your OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## API Used

**OpenWeatherMap API**

Used to retrieve current weather conditions, geographical information and forecast data.

## Environment Variables

The project uses the following environment variable:

| Variable | Description |
|---|---|
| VITE_WEATHER_API_KEY | OpenWeatherMap API key |

Refer to `.env.example` for the required configuration.

## Build

To create a production build:

```bash
npm run build
```

## Screenshots


### Home Page
![Weather App Home](screenshots/home.png)

### 5-Day Weather Forecast
![Weather Forecast](screenshots/forecast.png)

### City Autocomplete
![City Search](screenshots/search.png)


## Live Demo

[Weather Application](https://weather-o2tv46l7a-weather-app-fdb2.vercel.app/)

## Author

Developed as part of the SapphireIQ Internship Project.

import { useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudIcon from "@mui/icons-material/Cloud";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import CompressIcon from "@mui/icons-material/Compress";
import AirIcon from "@mui/icons-material/Air";
import VisibilityIcon from "@mui/icons-material/Visibility";
import WbTwilightIcon from "@mui/icons-material/WbTwilight";
import NightsStayIcon from "@mui/icons-material/NightsStay";
const WeatherDetail = ({ label, value, icon }) => (
  <Grid xs={6} sm={4}>
    <Card
      variant="outlined"
      sx={{
        padding: 2.5,
        textAlign: "center",
        height: "100%",
        borderRadius: 3,
        border: "1px solid #dbeafe",
        background: "linear-gradient(145deg, #ffffff, #f0f7ff)",
        boxShadow: "0 4px 15px rgba(30, 64, 175, 0.06)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 20px rgba(30, 64, 175, 0.13)",
        },
      }}
    >
      {icon}

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1, fontWeight: 600 }}
      >
        {label}
      </Typography>

      <Typography
        variant="h6"
        sx={{ mt: 0.5, fontWeight: 800, color: "#173b70" }}
      >
        {value}
      </Typography>
    </Card>
  </Grid>
);

function InfoBox({ info, forecast }) {
  const [unit, setUnit] = useState("C");

  const temperature = info.temperature;
  const displayTemperature =
    unit === "C" ? temperature : (temperature * 9) / 5 + 32;
  const today = new Date((info.sunrise + info.timezone) * 1000)
    .toISOString()
    .slice(0, 10);

  const todayForecast = forecast.filter((item) => {
    const forecastDate = new Date((item.dt + info.timezone) * 1000)
      .toISOString()
      .slice(0, 10);

    return forecastDate === today;
  });

  const dailyMinTemperature =
    todayForecast.length > 0
      ? Math.min(...todayForecast.map((item) => item.main.temp_min))
      : info.minTemperature;

  const dailyMaxTemperature =
    todayForecast.length > 0
      ? Math.max(...todayForecast.map((item) => item.main.temp_max))
      : info.maxTemperature;
  const description = info.description.toLowerCase();

  const displayMinTemperature =
    unit === "C" ? dailyMinTemperature : (dailyMinTemperature * 9) / 5 + 32;

  const displayMaxTemperature =
    unit === "C" ? dailyMaxTemperature : (dailyMaxTemperature * 9) / 5 + 32;

  const temperatureColor =
    temperature > 30 ? "red" : temperature < 10 ? "blue" : "black";

  const isSnowy = temperature <= 0;

  let WeatherIcon;

  if (description.includes("snow") || temperature <= 0) {
    WeatherIcon = AcUnitIcon;
  } else if (description.includes("thunderstorm")) {
    WeatherIcon = ThunderstormIcon;
  } else if (description.includes("rain") || description.includes("drizzle")) {
    WeatherIcon = WaterDropIcon;
  } else if (description.includes("cloud")) {
    WeatherIcon = CloudIcon;
  } else {
    WeatherIcon = WbSunnyIcon;
  }

  return (
    <Card
      sx={{
        maxWidth: 550,
        width: "100%",
        boxSizing: "border-box",
        minWidth: 0,
        margin: "30px auto",
        borderRadius: 5,
        overflow: "hidden",
        border: "1px solid #dbeafe",
        boxShadow: "0 15px 40px rgba(30, 64, 175, 0.15)",
        background: isSnowy
          ? "linear-gradient(135deg, #e3f2fd, #90caf9)"
          : "linear-gradient(145deg, #ffffff, #f8fbff)",
      }}
    >
      <CardMedia
        component="div"
        sx={{
          height: 180,
          background: isSnowy
            ? "linear-gradient(135deg, #60a5fa, #dbeafe)"
            : "linear-gradient(135deg, #1d4ed8, #38bdf8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <WeatherIcon
          sx={{
            fontSize: 60,
            color: "white",
          }}
        />

        <Typography variant="h5" color="white">
          {isSnowy ? "Winter Weather" : "Weather"}
        </Typography>
      </CardMedia>

      <CardContent
        sx={{
          padding: 4,
          "&:last-child": {
            paddingBottom: 4,
          },
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            textAlign: "center",
            fontWeight: 700,
            color: "#173b70",
          }}
        >
          {info.city}, {info.country}
        </Typography>

        <Typography
          variant="h3"
          sx={{
            color: temperatureColor,
            fontWeight: 800,
            fontSize: "3.5rem",
            letterSpacing: "-2px",
            textAlign: "center",
            marginTop: 1,
            marginBottom: 1,
          }}
        >
          {displayTemperature.toFixed(1)} °{unit}
        </Typography>

        <Button
          variant="outlined"
          onClick={() => setUnit(unit === "C" ? "F" : "C")}
          sx={{
            display: "block",
            margin: "15px auto 20px",
            padding: "9px 22px",
            borderRadius: "25px",
            borderColor: "#2563eb",
            color: "#2563eb",
            fontWeight: 700,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#eff6ff",
              borderColor: "#1d4ed8",
            },
          }}
        >
          Switch to °{unit === "C" ? "F" : "C"}
        </Button>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "#475569",
            fontWeight: 600,
            fontSize: "16px",
            marginTop: 1,
          }}
        >
          Feels Like:{" "}
          {unit === "C" ? info.feelsLike : (info.feelsLike * 9) / 5 + 32} °
          {unit}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "#2563eb",
            fontWeight: 700,
            textTransform: "capitalize",
            marginTop: 1,
          }}
        >
          {info.description}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "#2563eb",
            fontWeight: 600,
            marginTop: 1.5,
          }}
        >
          Minimum Temperature: {displayMinTemperature.toFixed(1)} °{unit}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            color: "#dc2626",
            fontWeight: 600,
            marginTop: 1,
          }}
        >
          Maximum Temperature: {displayMaxTemperature.toFixed(1)} °{unit}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mt: 4,
            mb: 2.5,
            textAlign: "center",
            fontWeight: 800,
            fontSize: "22px",
            color: "#173b70",
            borderBottom: "2px solid #dbeafe",
            paddingBottom: 1.5,
          }}
        >
          Weather Details
        </Typography>

        <Grid container spacing={2} sx={{ width: "100%", margin: 0 }}>
          <WeatherDetail
            label="Humidity"
            value={`${info.humidity}%`}
            icon={<WaterDropIcon color="primary" />}
          />

          <WeatherDetail
            label="Pressure"
            value={`${info.pressure} hPa`}
            icon={<CompressIcon color="primary" />}
          />

          <WeatherDetail
            label="Wind Speed"
            value={`${info.windSpeed} m/s`}
            icon={<AirIcon color="primary" />}
          />

          <WeatherDetail
            label="Visibility"
            value={`${info.visibility} km`}
            icon={<VisibilityIcon color="primary" />}
          />

          <WeatherDetail
            label="Sunrise"
            value={new Date((info.sunrise + info.timezone) * 1000)
              .toUTCString()
              .slice(17, 22)}
            icon={<WbTwilightIcon color="primary" />}
          />

          <WeatherDetail
            label="Sunset"
            value={new Date((info.sunset + info.timezone) * 1000)
              .toUTCString()
              .slice(17, 22)}
            icon={<NightsStayIcon color="primary" />}
          />
        </Grid>
      </CardContent>
    </Card>
  );
}

export default InfoBox;



import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

function ForecastBox({ forecast }) {
  const getWeatherIcon = (condition) => {
    if (condition === "Clear") {
      return "☀️";
    }

    if (condition === "Clouds") {
      return "☁️";
    }

    if (condition === "Rain") {
      return "🌧️";
    }

    if (condition === "Drizzle") {
      return "🌦️";
    }

    if (condition === "Thunderstorm") {
      return "⛈️";
    }

    if (condition === "Snow") {
      return "❄️";
    }

    return "🌤️";
  };

  // Get one forecast entry for each day
  // Group forecast entries by date
  const groupedForecast = {};

  forecast.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (!groupedForecast[date]) {
      groupedForecast[date] = [];
    }

    groupedForecast[date].push(item);
  });

  // Select the forecast closest to 12 PM for each day
  const dailyForecast = Object.values(groupedForecast)
    .map((dayForecast) => {
      return dayForecast.reduce((closest, current) => {
        const closestHour = new Date(closest.dt_txt).getHours();
        const currentHour = new Date(current.dt_txt).getHours();

        return Math.abs(currentHour - 12) < Math.abs(closestHour - 12)
          ? current
          : closest;
      });
    })
    .slice(0, 5);

  return (
    <div style={{ marginTop: "30px" }}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          fontWeight: 800,
          color: "#173b70",
          textAlign: "center",
          mb: 3,
          letterSpacing: "-0.5px",
        }}
      >
        5-Day Weather Forecast
      </Typography>
      <Typography
        variant="body2"
        sx={{
          textAlign: "center",
          color: "#64748b",
          mb: 3,
        }}
      >
        Weather updates for the next 5 days
      </Typography>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          overflowX: "auto",
          paddingBottom: "12px",
          justifyContent: "center",
          alignItems: "stretch",
        }}
      >
        {dailyForecast.length === 0 ? (
          <p>Forecast data is not available.</p>
        ) : (
          dailyForecast.map((item, index) => (
            <Card
              key={index}
              sx={{
                width: { xs: "100%", sm: "180px" },
                maxWidth: "200px",
                flex: "1 1 160px",
                textAlign: "center",
                borderRadius: 4,
                border: "1px solid #e2e8f0",
                background:
                  item.weather[0].main === "Rain"
                    ? "linear-gradient(145deg, #dbeafe, #bfdbfe)"
                    : item.weather[0].main === "Clear"
                      ? "linear-gradient(145deg, #fef3c7, #fde68a)"
                      : item.weather[0].main === "Clouds"
                        ? "linear-gradient(145deg, #f1f5f9, #cbd5e1)"
                        : item.weather[0].main === "Snow"
                          ? "linear-gradient(145deg, #ecfeff, #cffafe)"
                          : "linear-gradient(145deg, #ffffff, #f0f7ff)",
                boxShadow: "0 5px 18px rgba(30, 64, 175, 0.08)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 25px rgba(30, 64, 175, 0.16)",
                },
              }}
            >
              <CardContent>
                <Typography variant="subtitle1">
                  {index === 0
                    ? "Today"
                    : new Date(item.dt_txt).toLocaleDateString("en-IN", {
                        weekday: "long",
                        day: "numeric",
                        month: "short",
                      })}
                </Typography>

                <Typography variant="h4">
                  {getWeatherIcon(item.weather[0].main)}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    fontWeight: 700,
                    color: "#64748b",
                    letterSpacing: 1,
                  }}
                >
                  {item.weather[0].main.toUpperCase()}
                </Typography>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: "#1d4ed8",
                    mt: 1,
                    mb: 1,
                  }}
                >
                  {item.main.temp.toFixed(1)}°C
                  <Typography variant="body2" sx={{ fontWeight: 600, mt: 1 }}>
                    Min: {item.main.temp_min.toFixed(1)}°C
                    {" | "}
                    Max: {item.main.temp_max.toFixed(1)}°C
                  </Typography>
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    textTransform: "capitalize",
                    fontWeight: 600,
                    color:
                      item.weather[0].main === "Rain" ||
                      item.weather[0].main === "Thunderstorm"
                        ? "#2563eb"
                        : item.weather[0].main === "Clear"
                          ? "#d97706"
                          : item.weather[0].main === "Snow"
                            ? "#0891b2"
                            : "#475569",
                  }}
                >
                  {item.weather[0].description}
                </Typography>

                <Typography variant="body2">
                  Humidity: {item.main.humidity}%
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Feels Like: {item.main.feels_like.toFixed(1)}°C
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Pressure: {item.main.pressure} hPa
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Rain Chance: {Math.round(item.pop * 100)}%
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  💨 Wind Speed: {item.wind.speed.toFixed(1)} m/s
                </Typography>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

export default ForecastBox;

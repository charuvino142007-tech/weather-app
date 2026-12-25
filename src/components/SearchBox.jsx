import { useState, useEffect } from "react";

import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { getCitySuggestions } from "../api/WeatherService";

function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [helperText, setHelperText] = useState("");

  useEffect(() => {
    if (city.trim().length < 1) {
      return;
    }

    const timer = setTimeout(async () => {
      const results = await getCitySuggestions(city.trim());
      const safeResults = Array.isArray(results) ? results : [];

      // Matching city names starting with typed letters first
      const sortedResults = safeResults.sort((a, b) => {
        const first = a.name.toLowerCase().startsWith(city.toLowerCase());
        const second = b.name.toLowerCase().startsWith(city.toLowerCase());

        return Number(second) - Number(first);
      });

      setSuggestions(sortedResults);
    }, 400);

    return () => clearTimeout(timer);
  }, [city]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (selectedCity) {
      onSearch(selectedCity);
      setHelperText("");
      return;
    }

    const trimmedCity = city.trim();

    if (trimmedCity === "") {
      setHelperText("Please enter city name");
      return;
    }
    if (trimmedCity.length < 2) {
      setHelperText("Please enter at least 2 characters");
      return;
    }

    setHelperText("");
    onSearch(trimmedCity);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        flexWrap: "wrap",
      }}
    >
      <Autocomplete
        fullWidth
        options={
          city.trim().length < 1
            ? []
            : Array.isArray(suggestions)
              ? suggestions
              : []
        }
        freeSolo
        value={selectedCity}
        inputValue={city}
        sx={{
          flex: "1 1 60%",
          minWidth: "200px",
          width: "auto",
          "& .MuiAutocomplete-paper": {
            borderRadius: "14px",
            marginTop: "5px",
            boxShadow: "0 8px 25px rgba(30, 64, 175, 0.15)",
            border: "1px solid #dbeafe",
          },
          "& .MuiAutocomplete-option": {
            padding: "12px 16px",
            fontSize: "14px",
          },
          "& .MuiAutocomplete-option[aria-selected='true']": {
            backgroundColor: "#dbeafe",
          },
        }}
        onInputChange={(event, newInputValue) => {
          setCity(newInputValue);
          setSelectedCity(null);
        }}
        onChange={(event, newValue) => {
          setSelectedCity(
            typeof newValue === "object" && newValue !== null ? newValue : null,
          );

          if (newValue && typeof newValue === "object") {
            setCity(newValue.label);
          }
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Enter City Name"
            variant="outlined"
            helperText={helperText}
            error={helperText !== ""}
            fullWidth
            margin="normal"
            sx={{
              "& .MuiInputBase-input": {
                padding: "10px 12px",
                fontSize: "15px",
              },
              "& .MuiOutlinedInput-root": {
                borderRadius: "14px",
                backgroundColor: "#ffffff",
                minHeight: "48px",

                "& fieldset": {
                  borderColor: "#bfdbfe",
                },

                "&:hover fieldset": {
                  borderColor: "#2563eb",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#2563eb",
                  borderWidth: "2px",
                },
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "#2563eb",
              },
            }}
          />
        )}
      />

      <Button
        type="submit"
        variant="contained"
        color="primary"
        sx={{
          width: { xs: "100%", sm: "30%" },
          minWidth: "130px",
          flexShrink: 0,
          marginTop: "10px",
          padding: "12px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #2563eb, #06b6d4)",
          fontWeight: "bold",
          fontSize: "16px",
          textTransform: "none",
          "&:hover": {
            background: "linear-gradient(135deg, #1d4ed8, #0891b2)",
          },
        }}
      >
        Search
      </Button>
    </form>
  );
}

export default SearchBox;

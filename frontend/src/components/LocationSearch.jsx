import React, { useState, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  Box,
  List,
  ListItem,
  Typography,
  Divider,
} from "@mui/material";
import { LocationOn, MyLocation } from "@mui/icons-material";
import axios from "axios";

const BaseUrl = "http://localhost:1337";

const LocationSearch = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // fetch cities from Strapi
  useEffect(() => {
    const fetchCities = async () => {
      if (!query.trim()) {
        setCities([]);
        setShowSuggestions(false);
        return;
      }

      setLoading(true);
      try {
        const { data } = await axios.get(
          `${BaseUrl}/api/cities?filters[name][$containsi]=${query}`
        );

        setCities(data.data.map((c) => ({ id: c.id, name: c.name })));
        setShowSuggestions(true);
      } catch (err) {
        console.error("Error fetching cities:", err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(fetchCities, 400);
    return () => clearTimeout(delayDebounce);
  }, [query]);

  // when user selects a city
  const handleCitySelect = (cityName) => {
    setSelectedCity(cityName);
    setShowSuggestions(false);
    setQuery("");
  };

  // detect current location using Geolocation + OpenStreetMap Nominatim
  // detect current location using Geolocation + OpenStreetMap Nominatim
const handleDetectLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  setLoading(true);
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;

        // Reverse geocode using OSM Nominatim
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await response.json();

        // Prefer smaller locality first
        const detected =
          data.address?.village ||
          data.address?.town ||
          data.address?.city ||
          data.address?.county ||
          data.address?.state_district ||
          data.address?.state ||
          "Unknown location";

        setSelectedCity(detected);
        setShowSuggestions(false);
      } catch (err) {
        console.error("Error detecting location:", err);
        alert("Unable to detect location. Try again.");
      } finally {
        setLoading(false);
      }
    },
    (error) => {
      console.error("Geolocation error:", error);
      alert("Location permission denied or unavailable.");
      setLoading(false);
    }
  );
};


  return (
    <Box sx={{ width: 250, position: "relative" }}>
      <TextField
        variant="outlined"
        size="small"
        placeholder="Select Location"
        value={selectedCity || query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelectedCity("");
        }}
        onFocus={() => query && setShowSuggestions(true)}
        sx={{
          bgcolor: "#fff",
          width: "100%",
          "& .MuiOutlinedInput-root": {
            borderRadius: "4px",
            height: "40px",
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationOn sx={{ color: "#0076D7" }} />
            </InputAdornment>
          ),
        }}
      />

      {showSuggestions && (
        <Box
          sx={{
            position: "absolute",
            bgcolor: "white",
            width: "100%",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "4px",
            mt: 0.5,
            zIndex: 1000,
            maxHeight: "240px",
            overflowY: "auto",
            border: "1px solid #ddd",
          }}
        >
          {/* Detect My Location Option */}
          <List dense>
            <ListItem
              onClick={handleDetectLocation}
              sx={{
                cursor: "pointer",
                "&:hover": { bgcolor: "#f5f5f5" },
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <MyLocation sx={{ fontSize: 20, color: "#0076D7" }} />
              <Typography variant="body2">Detect My Location</Typography>
            </ListItem>
          </List>

          <Divider />

          {/* City Suggestions */}
          <List dense>
            {cities.map((city) => (
              <ListItem
                key={city.id}
                onClick={() => handleCitySelect(city.name)}
                sx={{
                  cursor: "pointer",
                  "&:hover": { bgcolor: "#f5f5f5" },
                }}
              >
                <Typography variant="body2">{city.name}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {/* Loader Box */}
      {showSuggestions && loading && (
        <Box
          sx={{
            position: "absolute",
            bgcolor: "white",
            width: "100%",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "4px",
            mt: 0.5,
            zIndex: 1000,
            p: 1,
            textAlign: "center",
          }}
        >
          <Typography variant="body2">Loading...</Typography>
        </Box>
      )}
    </Box>
  );
};

export default LocationSearch;

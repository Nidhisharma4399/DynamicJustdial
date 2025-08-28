import React, { useState, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  Box,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";

const BaseUrl = "http://localhost:1337";

const SearchBusiness = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      if (!query.trim()) {
        setCategories([]);
        setShowSuggestions(false);
        return;
      }

      setLoading(true);
      try {
        // ✅ Strapi v5 filtering with containsi
        const { data } = await axios.get(
          `${BaseUrl}/api/bussinesscategories?filters[name][$containsi]=${query}`
        );

        console.log("Business Category API Response:", data);

        // ✅ Directly use `c.name` because no attributes wrapper in response
        setCategories(
          data.data.map((c) => ({
            id: c.id,
            name: c.name, // ✅ fixed
          }))
        );
        setShowSuggestions(true);
      } catch (err) {
        console.error("Error fetching business categories:", err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(fetchCategories, 400);
    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleCategorySelect = (catName) => {
    setSelectedCategory(catName);
    setShowSuggestions(false);
    setQuery("");
  };

  return (
    <Box sx={{ width: 300, position: "relative" }}>
      <TextField
        variant="outlined"
        size="small"
        placeholder="Search for Bussiness, Service or Product"
        value={selectedCategory || query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelectedCategory("");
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
              <SearchIcon sx={{ color: "#0076D7" }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Suggestions dropdown */}
      {showSuggestions && categories.length > 0 && (
        <Box
          sx={{
            position: "absolute",
            bgcolor: "white",
            width: "100%",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "4px",
            mt: 0.5,
            zIndex: 1000,
            maxHeight: "200px",
            overflowY: "auto",
            border: "1px solid #ddd",
          }}
        >
          <List dense>
            {categories.map((cat) => (
              <ListItem
                key={cat.id}
                onClick={() => handleCategorySelect(cat.name)}
                sx={{
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "#f5f5f5",
                  },
                  gap: 1,
                }}
              >
                {cat.imgurl && (
                  <img
                    alt={cat.name}
                    width="24"
                    height="24"
                  />
                )}
                <Typography variant="body2">{cat.name}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {/* Loading state */}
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

export default SearchBusiness;

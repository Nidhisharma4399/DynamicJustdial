import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import CakeIcon from "@mui/icons-material/Cake";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import RamenDiningIcon from "@mui/icons-material/RamenDining";
import SetMealIcon from "@mui/icons-material/SetMeal";
import EmojiFoodBeverageIcon from "@mui/icons-material/EmojiFoodBeverage";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import DinnerDiningIcon from "@mui/icons-material/DinnerDining";
import CelebrationIcon from "@mui/icons-material/Celebration";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import Header from "./Header";
import FloatingIcon from "./FloatingIcon";
import Footer from "./Footer";

const categories = [
  { title: "Caterers", icon: <RestaurantMenuIcon /> },
  { title: "Brahmin Food Caterers", icon: <EmojiFoodBeverageIcon /> },
  { title: "Non Veg Caterers", icon: <FastfoodIcon /> },
  { title: "Punjabi Caterers", icon: <RamenDiningIcon /> },
  { title: "Caterers For Wedding", icon: <CelebrationIcon /> },
  { title: "Caterers For Birthday Parties", icon: <CakeIcon /> },
  { title: "Maharashtrian Caterers", icon: <LunchDiningIcon /> },
  { title: "North Indian Caterers", icon: <DinnerDiningIcon /> },
  { title: "South Indian Caterers", icon: <SetMealIcon /> },
  { title: "Caterers For Parties", icon: <LocalDiningIcon /> },
  { title: "Muslim Food Caterers", icon: <SetMealIcon /> },
  { title: "Caterers For Office", icon: <LunchDiningIcon /> },
  { title: "Veg Caterers", icon: <EmojiFoodBeverageIcon /> },
];

const CatererOptions = () => {
  return (
    <>
    <Header />
    <Box sx={{ p: 0 }}>
    {/* Banner Image */}
     <Box component="img" src="https://www.justdial.com/web-images/b_275.jpg?w=3840&q=75" sx={{width: "100%", height: 180, objectFit: "cover" , mb:1}} />
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "200", ml:1}}>
        Caterer
      </Typography>

      {/* Search Bar */}
      <TextField
        placeholder="Search All Category"
        variant="outlined"
        fullWidth
        sx={{ mb: 4 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* Categories in multiple rows (no scrollbar) */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          ml:5
        }}
      >
        {categories.map((cat, index) => (
          <Card
            key={index}
            sx={{
              height:120,
              width: 150,
              textAlign: "center",
              borderRadius: 2,
              boxShadow: 1,
              cursor: "pointer",
              "&:hover": {
                boxShadow: 5,
                bgcolor: "#f9f9f9",
              },
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                p: 1,
              }}
            >
              <Box sx={{ fontSize: 40, mb: 1 }}>{cat.icon}</Box>
              <Typography variant="subtitle2">{cat.title}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
    <FloatingIcon />
    <Footer />
    </>
  );
};

export default CatererOptions;

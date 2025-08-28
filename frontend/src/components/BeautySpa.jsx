import React from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  TextField,
  IconButton,
  Button,
  Grid,
  Typography,
  InputAdornment,
  Card,
  CardContent,
} from "@mui/material";
import {
  Search as SearchIcon,
  LocationOn,
  Spa,
  FaceRetouchingNatural,
  ContentCut,
  Female,
  Male,
  Healing,
  EmojiPeople,
} from "@mui/icons-material";
import { Link } from "react-router-dom"; // Import Link
import Header from "./Header";
import FloatingIcon from "./FloatingIcon";
import Footer from "./Footer";

const categories = [
  { name: "Beauty Parlours", icon: <Female fontSize="large" />, link: "/BeautyParlour1" },
  { name: "Groom Makeup Artists", icon: <Male fontSize="large" /> },
  { name: "Beauty Clinics", icon: <Healing fontSize="large" /> },
  { name: "Salons", icon: <ContentCut fontSize="large" /> },
  { name: "Bridal Makeup Artists", icon: <FaceRetouchingNatural fontSize="large" /> },
  { name: "Beauty Spas", icon: <Spa fontSize="large" /> },
];

export default function BeautyPage() {
  return (
    <Box>
      <Header />
      
      {/* Hero Image */}
      <Box
        sx={{
          width: "100%",
          height: 200,
          backgroundImage: `url("https://www.justdial.com/web-images/b_264.jpg?w=3840&q=75")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></Box>

      {/* Search & Categories */}
      <Container sx={{ py: 3 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
          Beauty -
        </Typography>

        <TextField
          fullWidth
          placeholder="Search All Category"
          size="small"
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <Grid container spacing={1}>
          {categories.map((cat, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              {cat.link ? (
                <Link to={cat.link} style={{ textDecoration: "none", color: "inherit" }}>
                  <Card
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 1,
                      cursor: "pointer",
                      borderRadius: 2,
                      "&:hover": { boxShadow: 3 },
                    }}
                  >
                    {cat.icon}
                    <CardContent sx={{ p: 1 }}>
                      <Typography variant="subtitle1" sx={{ ml: 1 }}>
                        {cat.name}
                      </Typography>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <Card
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    p: 1,
                    cursor: "pointer",
                    borderRadius: 2,
                    "&:hover": { boxShadow: 3 },
                  }}
                >
                  {cat.icon}
                  <CardContent sx={{ p: 1 }}>
                    <Typography variant="subtitle1" sx={{ ml: 1 }}>
                      {cat.name}
                    </Typography>
                  </CardContent>
                </Card>
              )}
            </Grid>
          ))}
        </Grid>
        
        <FloatingIcon />
        <Footer />
      </Container>
    </Box>
  );
}
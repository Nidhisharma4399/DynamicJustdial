import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  Button,
  TextField,
  Chip,
  Rating,
  Divider,
  IconButton,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FilterListIcon from "@mui/icons-material/FilterList";
import Header from "./Header";
import FloatingIcon from "./FloatingIcon";
import Footer from "./Footer";

// Dummy Data
const parlours = [
  {
    id: 1,
    name: "Matrix Neemuch",
    rating: 4.0,
    reviews: 41,
    address: "Neemuch Chawni, Neemuch",
    tags: ["Bridal Makeup"],
    phone: "07022415682",
    image: "https://content.jdmagicbox.com/v2/comp/neemuch/t1/9999p7423.7423.230218154720.q8t1/catalogue/matrix-neemuch-neemuch-chawni-neemuch-women-beauty-parlours-ttbf7dxdwc-250.jpg?w=640&q=75",
  },
  {
    id: 2,
    name: "Kut It Out",
    rating: 3.9,
    reviews: 41,
    address: "LIC Road Neemuch Chawni, Neemuch",
    tags: ["Waxing", "Facial", "Bridal Makeup"],
    phone: "09980854408",
    image: "https://content.jdmagicbox.com/comp/neemuch/v7/9999p7423.7423.141209155500.e9v7/catalogue/kut-it-out-neemuch-city-neemuch-beauty-spas-tk0xc9ygug-250.jpg?w=640&q=75",
  },
  {
    id: 3,
    name: "Vishal The Family Salon",
    rating: 4.6,
    reviews: 242,
    address: "Tagore Marg Neemuch HO, Neemuch",
    tags: ["Home Services", "Waxing", "Bridal Makeup"],
    phone: "08460500244",
    image: "https://content.jdmagicbox.com/v2/comp/neemuch/c5/9999p7423.7423.140312085956.x9c5/catalogue/vishal-the-family-salon-neemuch-unisex-salons-alsf3wi1gc-250.jpg?w=640&q=75",
  },
];

export default function BeautyParlourPage() {
  return (
    <>
      {/* Top Navbar */}
      <Header />

      {/* Banner */}
      <Box sx={{ bgcolor: "#f8f8f8", py: 1, textAlign: "center" }}>
        <img
          src="https://images.jdmagicbox.com/indore/x4/0731px731.x731.181217174052.z7x4/cbnr/e23141299528c6a007c7701177e8cc10.jpeg"
          alt="banner"
          style={{ maxWidth: "100%", borderRadius: 4 }}
        />
      </Box>

      <Container sx={{ mt: 3 }}>
        <Grid container spacing={3}>
          {/* Left side: Listings */}
          <Grid item xs={12} md={8}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              Popular Beauty Parlours in Neemuch
            </Typography>

            {/* Filter / Sort Bar */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
                alignItems: "center",
              }}
            >
              <Button variant="outlined" size="small">
                Sort by
              </Button>
              <Button variant="outlined" size="small">
                Type
              </Button>
              <Button variant="outlined" size="small">
                Open Now
              </Button>
              <Button variant="outlined" size="small">
                Top Rated
              </Button>
              <Button variant="outlined" size="small">
                JD Verified
              </Button>
              <Button variant="outlined" size="small">
                Ratings
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<FilterListIcon />}
              >
                All Filters
              </Button>
            </Box>

            {/* Parlour Cards */}
            {parlours.map((parlour) => (
              <Card
                key={parlour.id}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  mb: 2,
                  p: 2,
                  borderRadius: 2,
                  boxShadow: 1,
                }}
              >
                <CardMedia
                  component="img"
                  image={parlour.image}
                  alt={parlour.name}
                  sx={{ width: 220, height: 180, borderRadius: 2, mr: 2 }}
                />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {parlour.name}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Rating
                      value={parlour.rating}
                      precision={0.1}
                      readOnly
                      size="small"
                    />
                    <Typography sx={{ ml: 1, fontSize: 14 }}>
                      {parlour.rating} ★ ({parlour.reviews} Ratings)
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    {parlour.address}
                  </Typography>
                  <Box sx={{ mb: 1 }}>
                    {parlour.tags.map((tag, idx) => (
                      <Chip
                        key={idx}
                        label={tag}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<PhoneIcon />}
                      size="small"
                    >
                      {parlour.phone}
                    </Button>
                    <Button
                      variant="outlined"
                      color="success"
                      startIcon={<WhatsAppIcon />}
                      size="small"
                    >
                      WhatsApp
                    </Button>
                    <Button variant="outlined" size="small">
                      Send Enquiry
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))}
          </Grid>

          {/* Right side: Enquiry Form */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: "sticky", top: 100 }}>
              <Card sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Get the list of best Beauty Parlours
                </Typography>
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  size="small"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Mobile Number"
                  variant="outlined"
                  size="small"
                  sx={{ mb: 2 }}
                />
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Are you looking for a job in Placement Services for Beauty
                  Salon (Candidate)?
                </Typography>
                <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                  <Button variant="outlined" size="small">
                    Yes
                  </Button>
                  <Button variant="outlined" size="small">
                    No
                  </Button>
                </Box>
                <Button variant="contained" fullWidth>
                  Send Enquiry
                </Button>
              </Card>
            </Box>
          </Grid>
        </Grid>
        <FloatingIcon />
        <Footer />
      </Container>
    </>
  );
}

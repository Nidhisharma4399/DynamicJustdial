import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Rating,
  Divider,
  TextField,
  FormControlLabel,
  Checkbox,
  Paper,
  IconButton,
} from "@mui/material";
import {
  Phone,
  WhatsApp,
  LocationOn,
  Star,
  StarBorder,
} from "@mui/icons-material";
import Header from "./Header";
import Footer from "./Footer"
import FloatingIcon from "./FloatingIcon"

const hotels = [
  {
    name: "Hotel Amrit Palace",
    rating: 4.3,
    reviews: 326,
    address: "Neemuch Nimbahera Road Neemuch Chawni, Neemuch",
    phone: "08460521558",
    image:
      "https://content.jdmagicbox.com/v2/comp/neemuch/n3/9999p7423.7423.170228001502.p4n3/catalogue/amrit-palace-nayagaon-c-f-neemuch-punjabi-restaurants-1ilw25a4r9-250.jpg?w=640&q=75",
    tags: ["Hotels"],
    trending: true,
    topSearch: true,
  },
  {
    name: "Shagun Palace",
    rating: 4.2,
    reviews: 319,
    address: "Bhatkhedi Road Manasa, Neemuch",
    phone: "08460557787",
    price: "₹3,808 per night",
    image:
      "https://content.jdmagicbox.com/comp/neemuch/s6/9999p7423.7423.190821092050.x3s6/catalogue/shagun-palace-hotel-manasa-neemuch-hotels-zv63iecy7j-250.jpg?w=640&q=75",
    tags: ["Swimming Pool", "Air Conditioned"],
    trending: true,
    verified: true,
  },
  {
    name: "Sundaram Marriage Garden Resort and Hotel",
    rating: 4.2,
    reviews: 36,
    address: "Neemuch City Road Neemuch Old City, Neemuch",
    phone: "09054540030",
    image:
      "https://content.jdmagicbox.com/v2/comp/neemuch/h8/9999p7423.7423.150217182348.n8h8/catalogue/hotel-sundram-and-marriage-resort-neemuch-hotels-k7uwa56inx-250.jpg?w=640&q=75",
    tags: ["Parking Available", "Wifi", "Air Conditioned"],
    verified: true,
  },
];

export default function HotelListing() {
  return (
    <Container maxWidth="lg" sx={{ py: 0 }}>
      {/* Header */}
      <Header />
      {/* Banner */}
      <Container maxWidth="lg" sx={{ bgcolor: "white", borderRadius: 2, mt: 1, p: 0 }}>
        <Box
          component="img"
          src="https://images.jdmagicbox.com/nashik/r6/0253px253.x253.000916257725.b9r6/cbnr/d7dfcfc122f12fa0b99109ba5b94e209.jpeg"
          alt="banner"
          sx={{ width: "100%", height: 120, objectFit:"cover", borderRadius: "2px 2px 0 0" }}
        />
        <Typography sx={{fontSize:"12px", mt:2}}>Neemuch - Hotels in Neemuch 156+ - Listings</Typography>
        <Box sx={{ p: 2 }}>
          <Typography variant="h5" gutterBottom>
            Popular Hotels in Neemuch
          </Typography>

          {/* Filters (simplified horizontal scroll with buttons) */}
          <Box sx={{ display: "flex", gap: 1, overflowX: "auto", py: 1 }}>
            {["Sort by", "Price", "AC Room", "Book a Room", "Online Booking", "Open Now", "Trending", "Top Rated", "Rank"].map(
              (f) => (
                <Button key={f} size="small" variant="outlined">
                  {f}
                </Button>
              )
            )}
            <Button size="small" variant="contained" onClick={() => setFilterDrawer(true)}>
              All Filters
            </Button>
          </Box>
        </Box>
        </Container>

      <Grid container spacing={3}>
        {/* Left - Listings */}
        <Grid item xs={12} md={8}>
          {hotels.map((hotel, index) => (
            <Card
              key={index}
              sx={{
                mb: 3,
                borderRadius: 2,
                boxShadow: 2,
                display: "flex",
                overflow: "hidden",
              }}
            >
              <CardMedia
                component="img"
                sx={{ width: 160 }}
                image={hotel.image}
                alt={hotel.name}
              />
              <Box sx={{ flex: 1 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {hotel.name}
                  </Typography>

                  {/* Rating */}
                  <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <Chip
                      label={`${hotel.rating}★`}
                      color="success"
                      size="small"
                      sx={{ fontWeight: "bold", mr: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {hotel.reviews} Ratings
                    </Typography>
                  </Box>

                  {/* Address */}
                  <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary" ml={0.5}>
                      {hotel.address}
                    </Typography>
                  </Box>

                  {/* Price (if available) */}
                  {hotel.price && (
                    <Typography
                      variant="body2"
                      color="success.main"
                      sx={{ mt: 1, fontWeight: "bold" }}
                    >
                      {hotel.price}
                    </Typography>
                  )}

                  {/* Tags */}
                  <Box sx={{ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
                    {hotel.tags.map((tag, i) => (
                      <Chip key={i} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>

                  {/* Action Buttons */}
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<Phone />}
                    >
                      {hotel.phone}
                    </Button>
                    <Button
                      variant="outlined"
                      color="success"
                      startIcon={<WhatsApp />}
                    >
                      WhatsApp
                    </Button>
                    <Button variant="outlined">Get Best Deal</Button>
                  </Box>
                </CardContent>
              </Box>
            </Card>
          ))}

          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Get the List of Top Hotels
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              We’ll send you contact details in seconds for free
            </Typography>

            <Box sx={{ my: 2 }}>
              <FormControlLabel control={<Checkbox />} label="Budget" />
              <FormControlLabel control={<Checkbox />} label="Luxury" />
              <FormControlLabel control={<Checkbox />} label="Others" />
            </Box>

            <TextField fullWidth label="Name" size="small" sx={{ mb: 2 }} />
            <TextField
              fullWidth
              label="Mobile Number"
              size="small"
              sx={{ mb: 2 }}
            />
            <Button variant="contained" fullWidth>
              Get Best Deal
            </Button>
            
          </Paper>
        </Grid>
      </Grid>
      <FloatingIcon/>
      <Footer />
    </Container>
  );
}

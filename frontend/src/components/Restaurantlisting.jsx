import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Grid,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
  Chip,
} from "@mui/material";
import {
  Search as SearchIcon,
  LocationOn,
  Language,
  VolumeUp,
  ShowChart,
  Menu as MenuIcon,
  Close,
} from "@mui/icons-material";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import Footer from "./Footer";
import FloatingIcon from "./FloatingIcon";
import Header from "./Header";

// Restaurant data
const restaurants = [
  {
    name: "Hotel Rajasthani",
    img: "https://content.jdmagicbox.com/comp/neemuch/b4/9999p7423.7423.170927144133.y3b4/catalogue/hotel-rajasthani-neemuch-city-neemuch-restaurants-617xrf8tby-250.jpg?w=640&q=75",
    rating: "3.9",
    ratingsCount: "2,027 Ratings",
    tag: "Responsive",
    location: "Near Mahindra Showroom, Mhow Road , Neemuch-458441",
    timing: "Opens until 11:00 AM tomorrow • ₹250 Price for two • Parking Available",
    phone: "07041408330",
    orderLink:
      "https://www.justdial.com/Mumbai/Afzals-Mao-Family-Restaurant-Opposite-Sai-Niketan-Building-Mazgaon/022P870087_BZDET?trkid=&term=&ncatid=10047018&area=&search=Best%20Biryani%20Restaurants%20in%20Mumbai%20-%20Order%20Food%20Online&mncatname=Biryani%20Restaurants&ftterm=&abd_btn=&abd_heading=&bd=1&cat_b2b_flag=0&searchfrom=lst",
  },
  {
    name: "Pet Pooja Restaurant",
    img: "https://content.jdmagicbox.com/comp/neemuch/d2/9999p7423.7423.220801135510.z2d2/catalogue/-ewtrnn9kmy-250.jpg?w=640&q=75",
    rating: "3.0",
    ratingsCount: "4 Ratings",
    tag: "Trending",
    location: "Opp.Lucky Milk Parlour, Main Road Neemuch, Neemuch-458441",
    timing: "Opens at 07:00 PM tomorrow • ₹550 Price for two",
    phone: "07041408330",
  },
  {
    name: "Raj Palace",
    img: "https://content.jdmagicbox.com/comp/neemuch/d4/9999p7423.7423.130118143527.y5d4/catalogue/raj-palace-restaurant-neemuch-ho-neemuch-restaurants-1u2uie1-250.jpg?w=640&q=75",
    ratingsCount: "200 Ratings",
    tag: "Responsive",
    location: "Near Railway station, Neemuch-458441",
    timing: "Opens at 07:00 PM Everyday • ₹500 Price for two",
    phone: "08511995254",
  },
  {
    name: "Nakoda Family Restaurant",
    img: "https://content.jdmagicbox.com/v2/comp/mumbai/k1/022pxx22.xx22.250523201742.c4k1/catalogue/sizzling-wok-by-jk-biryani-dn-nagar-andheri-west-mumbai-restaurants-dk6v8ou537-250.jpg?w=640&q=75",
    rating: "5.0",
    ratingsCount: "15 Ratings",
    tag: "Trending",
    location: "Infront Of Police Station Sarwania-Maharaj , Neemuch-458441",
    timing: "Open until 12:00 AM • ₹400 Price for two",
    phone: "09035049317",
  },
];

export default function RestaurantDiscovery() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [filterDrawer, setFilterDrawer] = useState(false);

  const openLangMenu = (e) => setAnchorEl(e.currentTarget);
  const closeLangMenu = () => setAnchorEl(null);

  return (
    <Box sx={{ bgcolor: "#f0f2f5", minHeight: "100vh" }}>
      {/* Header */}
        <Header />

      {/* Banner */}
      <Container maxWidth="lg" sx={{ bgcolor: "white", borderRadius: 2, mt: 1, p: 0 }}>
        <Box
          component="img"
          src="https://assets.cntraveller.in/photos/66eba5797fa1cd508d7c6d34/16:9/w_1024,c_limit/Copy-of-Food-at-Waarsa.jpg"
          alt="banner"
          sx={{ width: "100%", height: 220, objectFit:"cover", borderRadius: "2px 2px 0 0" }}
        />
        <Box sx={{ p: 2 }}>
          <Typography variant="h5" gutterBottom>
            Best Pure Veg Restaurants in Neemuch - Order Food Online
          </Typography>

          {/* Filters (simplified horizontal scroll with buttons) */}
          <Box sx={{ display: "flex", gap: 1, overflowX: "auto", py: 1 }}>
            {["Sort by", "Price", "Pure Veg", "Book a Table", "Online Ordering", "Open Now", "Trending", "Top Rated", "Rank"].map(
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
      

      {/* Restaurants List */}
      <Container maxWidth="lg" sx={{ mt: 3 }}>
        {restaurants.map((r, i) => (
          <Paper 
            key={i} 
            sx={{ 
              p: 2, 
              mb: 2, 
              display: "flex", 
              gap: 2,
              cursor: "pointer", // Add cursor pointer to indicate clickability
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: 3
              }
            }}
          >
            {r.name === "Hotel Rajasthani" ? (
              // Wrap Hotel Rajasthani with Link
              <Link to="/RajasthaniRestaurant" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexGrow: 1, gap: 16 }}>
                <Box component="img" src={r.img} alt={r.name} sx={{ width: 120, height: 120, borderRadius: 2, objectFit: "cover" }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">{r.name}</Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <Chip label={`${r.rating} ★`} size="small" color="success" sx={{ mr: 1 }} />
                    {r.ratingsCount} - {r.tag}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    📍 {r.location}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {r.timing}
                  </Typography>
                  <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                    <Button size="small" variant="contained" color="success" href={`tel:${r.phone}`}>
                      Call
                    </Button>
                    <Button size="small" variant="contained" href={r.orderLink || "#"}>
                      Order Online
                    </Button>
                    <Button size="small" variant="contained" color="inherit">
                      Menu
                    </Button>
                  </Box>
                </Box>
              </Link>
            ) : (
              // Regular layout for other restaurants
              <>
                <Box component="img" src={r.img} alt={r.name} sx={{ width: 120, height: 120, borderRadius: 2, objectFit: "cover" }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">{r.name}</Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <Chip label={`${r.rating} ★`} size="small" color="success" sx={{ mr: 1 }} />
                    {r.ratingsCount} - {r.tag}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    📍 {r.location}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {r.timing}
                  </Typography>
                  <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                    <Button size="small" variant="contained" color="success" href={`tel:${r.phone}`}>
                      Call
                    </Button>
                    <Button size="small" variant="contained" href={r.orderLink || "#"}>
                      Order Online
                    </Button>
                    <Button size="small" variant="contained" color="inherit">
                      Menu
                    </Button>
                  </Box>
                </Box>
              </>
            )}
          </Paper>
        ))}
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Button variant="outlined">Load More</Button>
        </Box>
      </Container>

      {/* Filter Drawer */}
      <Drawer anchor="right" open={filterDrawer} onClose={() => setFilterDrawer(false)}>
        <Box sx={{ width: 300, p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h6">More Filters</Typography>
            <IconButton onClick={() => setFilterDrawer(false)}>
              <Close />
            </IconButton>
          </Box>
          <Divider />
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Quick Filters
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
            {["Book a Table", "Online Ordering", "Open Now", "Trending", "Top Rated", "Quick Response", "JD Verified"].map(
              (f) => (
                <Chip key={f} label={f} variant="outlined" />
              )
            )}
          </Box>
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Price
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
            {["0-500", "500-1000", "1000-2000", "2000+"].map((f) => (
              <Chip key={f} label={f} variant="outlined" />
            ))}
          </Box>
        </Box>
      </Drawer>
      
      {/* Floating Action Buttons */}
        <FloatingIcon />

 </Container>
      {/* Footer */}
      <Container maxWidth="lg" sx={{ mt: 1, borderTop: "1px solid #ddd", pt: 3, pb: 3 }}>
        <Footer />
        <Typography variant="body2" color="text.secondary" align="center">
          Copyrights 2008-25. All Rights Reserved. Privacy | Terms | Infringement
        </Typography>
      </Container>
     
    </Box>
  );
}
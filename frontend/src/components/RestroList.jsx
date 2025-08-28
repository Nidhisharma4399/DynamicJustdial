import React from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import {
  LocationOn,
  Search,
  Language,
  VolumeUp,
  BarChart,
} from "@mui/icons-material";
import Footer from "./Footer";
import FloatingIcon from "./FloatingIcon";
import Header from "./Header";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Indian Flavours",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_indianflavours.jpg?w=640&q=75",
    items: ["Tandoori", "South Indian", "Pure Veg", "North Indian"],
  },
  {
    name: "Global Cuisines",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_globalcuisines.jpg?w=640&q=75",
    items: ["Pan Asian", "Continental", "Chinese", "Italian"],
  },
  {
    name: "Nightlife",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_nightlife.jpg?w=640&q=75",
    items: ["Pubs", "Lounge Bars", "Night Clubs", "Restaurants & Bars"],
  },
  {
    name: "Quick Bites",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_quickbites.jpg?w=640&q=75",
    items: ["Bakeries", "Coffee Shops", "Fast Food", "Pizza Outlets"],
  },
  {
    name: "Sweet Tooth",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_sweettooth.jpg?w=640&q=75",
    items: ["Cake Shops", "Desserts", "Donut Outlets"],
  },
  {
    name: "Foodie",
    img: "https://akam.cdn.jdmagicbox.com/images/icons/website/i_foodie.jpg?w=640&q=75",
    items: ["Chinese", "Dhaba Joints", "Fab Biryanis", "Thali Feasts"],
  },
];

export default function RestaurantDiscovery() {
  return (
    <Box sx={{ bgcolor: "#f0f2f5", minHeight: "400px", pt: 1  }}>
        {/* Header */}
        <Header />

      <Container maxWidth="lg" sx={{ bgcolor: "white", borderRadius: 2, py: 0 }}>
        {/* Hero Banner */}
        <Box sx={{ position: "relative", mb: 2 }}>
          <img
            src="https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/resfilter_banner_image.png?w=3840&q=75"
            alt="Banner"
            style={{ width: "100%", maxHeight: 500, objectFit: "cover" }}
          />
          <Typography
            variant="h3"
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              color: "white",
              textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
              fontWeight: "bold",
              letterSpacing: 2,
            }}
          >
            IT'S ALL ABOUT FOOD
          </Typography>
        
            {/* Action Buttons */}
            <Grid container spacing={2} justifyContent="center" sx={{ mb: 0  }}>
                <Grid item xs={12} md={3}>
                    <Card sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        🤝 Book A Table
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Make Reservation &gt;
                    </Typography>
                    </Card>
                </Grid>
                <Grid item xs={12} md={3}>
                    <Card sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        🍽 What’s Trending?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Try it Yourself &gt;
                    </Typography>
                    </Card>
                </Grid>
                <Grid item xs={12} md={3}>
                    <Card sx={{ p: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        🍜 Order Food
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        5830 Restaurants &gt;
                    </Typography>
                    </Card>
                </Grid>
            </Grid>
        </Box>

        {/* Category Cards */}
        <Grid container spacing={3}>
          {categories.map((cat, i) => (
            <Grid item xs={12} sm={6} md={2} key={i}>
              {/* Fixed the category name comparison */}
              <Link 
                to={cat.name === "Indian Flavours" ? "/RestroFoodOptions" : "#"} 
                style={{ textDecoration: 'none' }}
              >
                <Card 
                  sx={{ 
                    height: "100%", 
                    borderRadius: 2, 
                    boxShadow: 2,
                    cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: 4
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="140"
                    image={cat.img}
                    alt={cat.name}
                  />
                  <CardContent>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {cat.name}
                    </Typography>
                    <List dense disablePadding>
                      {cat.items.map((item, j) => (
                        <ListItem key={j} sx={{ py: 0 }}>
                          <ListItemText
                            primaryTypographyProps={{
                              fontSize: 12,
                            }}
                            primary={item}
                          />
                        </ListItem>
                      ))}
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText
                          primary={<Typography fontSize={12}>More</Typography>}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>

        {/* View All Categories Button */}
        <Box textAlign="center" mt={4}>
          <Button variant="contained" size="large">
            View All Categories
          </Button>
        </Box>
        <FloatingIcon />
      </Container>
        {/* Footer */}
        <Box sx={{ bgcolor: "#F0F2F5", py: 4, mt: 6 , margin:4 }}>
        < Footer />
        </Box>

      
    </Box>
  );
}

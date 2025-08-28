import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Container,
  Button,
} from "@mui/material";
import Header from "./Header";
import FloatingIcon from "./FloatingIcon";
import Footer from "./Footer";

// Data for Wedding Planning Categories
const weddingPlanning = [
  { title: "Banquet Halls", img: "https://images.jdmagicbox.com/standard/shopfront/8c08d9965745c9b1ed4fb8aec59b74d3.png" },
  { title: "Catering Services", img: "https://images.jdmagicbox.com/standard/shopfront/04fa50edc4566dd7e53e0f0706315450.png" },
  { title: "Stage Decorators", img: "https://images.jdmagicbox.com/standard/shopfront/04fa50edc4566dd7e53e0f0706315450.png" },
  { title: "Photographers", img: "https://images.jdmagicbox.com/standard/shopfront/c735afc2f5ad3be2ea1b2e963496c75a.png" },
  { title: "Pandits", img: "https://images.jdmagicbox.com/standard/shopfront/a17c648d6dd9a65d4304af4920f08e39.png" },
  { title: "Invitation cards", img: "https://images.jdmagicbox.com/standard/shopfront/f7f281d2f53a3d2a4aa7f8642db792d1.png" },
];

// Data for Wedding Planning for Bride
const bridePlanning = [
  { title: "Bridal Wear", img: "https://images.jdmagicbox.com/standard/shopfront/ba500b7ae8dcedfd57806e0c81b9790e.png" },
  { title: "Jewellery Showrooms", img: "https://images.jdmagicbox.com/standard/shopfront/bc3d829be2db9d308dd433370c746ad4.png" },
  { title: "Makeup Artists", img: "https://images.jdmagicbox.com/standard/shopfront/3e79d0b40abb241093d7e95987a90a80.png" },
  { title: "Mehendi Artists", img: "http://images.jdmagicbox.com/standard/shopfront/1d29d164f838ce3dacfa8b3fd3efd60c.png" },
  { title: "Hair Stylists", img: "https://images.jdmagicbox.com/standard/shopfront/fee39c8b25e14de5b3696580bde38802.png" },
  { title: "Salons", img: "https://images.jdmagicbox.com/standard/shopfront/9c73337e3cb797a4b2d83ea65ebc78ed.png" },
];

// Sample Data
const groomServices = [
  { title: "Wedding Suits", img: "https://images.jdmagicbox.com/standard/shopfront/a6fc9e5bf3646a3b626624275f323f72.png" },
  { title: "Salons for Men", img: "https://images.jdmagicbox.com/standard/shopfront/c5e5a7622d5858d7ec4f77e067205898.png" },
  { title: "Horses on Hire", img: "https://images.jdmagicbox.com/standard/shopfront/aae25882e65fb568e3b9613ac37aa304.png" },
  { title: "Bachelor Party", img: "https://images.jdmagicbox.com/standard/shopfront/cfbb3f25f325e0fb30e08dbe73970767.png" },
  { title: "Makeup Artists", img: "https://images.jdmagicbox.com/standard/shopfront/8e88c9737e7943d662e06901876381e3.png" },
  { title: "Hair Stylist ", img: "https://images.jdmagicbox.com/standard/shopfront/e7e77de6bd3c27e704517371542d51de.png" },
];

const preWeddingServices = [
  { title: "Wedding Astrologers", img: "http://images.jdmagicbox.com/standard/shopfront/9eb96e178ff3624c74edcdb0226a3df5.png" },
  { title: "Marriage Certificate", img: "https://images.jdmagicbox.com/standard/shopfront/120836d79a40e053bd4e260cce214d36.png" },
  { title: "Jewellery", img: "https://images.jdmagicbox.com/standard/shopfront/36ca026b15aff85feb4146b3af428da0.png" },
  { title: "Readymade Sarees", img: "https://images.jdmagicbox.com/standard/shopfront/f5705b6473fd3aad3206659607f06a58.png" },
  { title: "Haldi Stage Decors", img: "https://images.jdmagicbox.com/standard/shopfront/4c0416cef603cbca9981b454f75ccbbf.png" },
  { title: "Wedding Card Printers", img: "https://images.jdmagicbox.com/standard/shopfront/47ddbb9c53c760e3611c61f9c1a4a4bf.png" },

];

const WeddingPlanningPage = () => {
  return (
    <>
    <Header />
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Section 1 - Wedding Planning */}
      <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3 }}>
        Wedding Planning
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {weddingPlanning.map((item, index) => (
          <Grid item xs={4} sm={2} key={index} textAlign="center">
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                overflow: "hidden",
                mx: "auto",
                mb: 1,
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
            <Typography variant="body1">{item.title}</Typography>
          </Grid>
        ))}
      </Grid>

      {/* Section 2 - Wedding Planning for Bride */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3 }}>
          Wedding Plannings for Bride
        </Typography>
        <Grid container spacing={3}>
          {bridePlanning.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: 2,
                  height: "100%",
                  mb:5
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={item.img}
                  alt={item.title}
                />
                <CardContent>
                  <Typography
                    variant="body1"
                    align="center"
                    sx={{ fontWeight: "bold" }}
                  >
                    {item.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Section 3 - Ad Banner */}
      
       <Box
            sx={{
            width: 120,
            height: 120,
            mb: 1,
            }}
        >
        <img
            src= "https://images.jdmagicbox.com/standard/shopfront/9c6d298c88077c0b10c4d7d1e43e383e.png"
            alt="img"
            style={{ width: "1150px", height: "120px", objectFit: "cover" }}
            />
        </Box>

        <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh" }}>
            {/* Banner */}
             <Box
                sx={{
                width: 120,
                height: 120,
                mb: 1,
            }}
            >
            <img
                src= "https://images.jdmagicbox.com/standard/shopfront/b4d0b3a1efe694ce58abc07f227b9595.png"
                alt="img"
                style={{ width: "1150px", height: "150px", objectFit: "cover" }}
                />
            </Box>

            {/* Wedding Planning for Groom */}
            <Container sx={{ mt: 5 }}>
                <Typography variant="h6" sx={{ mb: 4, fontWeight: "bold", mt:4 }}>
                Wedding Plannings for Groom
                </Typography>
                <Grid container spacing={2} wrap="nowrap" sx={{ overflowX: "auto" }}>
                {groomServices.map((item, index) => (
                    <Grid item key={index} sx={{ minWidth: 170 }}>
                    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                        <CardMedia
                        component="img"
                        height="140"
                        image={item.img}
                        alt={item.title}
                        />
                        <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold" fontSize={12}>
                            {item.title}
                        </Typography>
                        </CardContent>
                    </Card>
                    </Grid>
                ))}
                </Grid>
            </Container>

            {/* Pre-Wedding Planning */}
            <Container sx={{ mt: 5 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                Pre-Wedding Planning
                </Typography>
                <Grid container spacing={2} wrap="nowrap" sx={{ }}>
                {preWeddingServices.map((item, index) => (
                    <Grid item key={index} sx={{ minWidth: 170 }}>
                    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                        <CardMedia
                        component="img"
                        height="140"
                        image={item.img}
                        alt={item.title}
                        />
                        <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold" fontSize={12}>
                            {item.title}
                        </Typography>
                        </CardContent>
                    </Card>
                    </Grid>
                ))}
                </Grid>
            </Container>
            </Box>
            <FloatingIcon />
            </Container>
            <Footer />
    </>
  );
};

export default WeddingPlanningPage;

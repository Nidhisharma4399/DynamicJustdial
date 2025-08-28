import React, { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  useTheme,
  useMediaQuery,
  Paper,
  Link as MuiLink, // Rename Material-UI Link to avoid conflict
} from '@mui/material';
import { Link } from 'react-router-dom'; // Import React Router Link
import Header from './Header';
import Footer from './Footer';
import FloatingIcon from './FloatingIcon';

const Restaurantcategory = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sample data for categories
  const categories = [
    { name: 'Pure Veg', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/pure_veg.jpg?w=96&q=75' },
    { name: 'Veg Biryani', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/biryani.jpg?w=96&q=75' },
    { name: 'Dhaba', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/dhaba.jpg?w=96&q=75' },
    { name: 'Gujarati', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/gujarati.jpg?w=96&q=75', subtitle: 'Yummy Che!' },
    { name: 'Malwani', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/malwani.jpg?w=96&q=75' },
    { name: 'Mughlai', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/mughlai.jpg?w=96&q=75' },
    { name: 'North Indian', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/north_indian.jpg?w=96&q=75' },
    { name: 'Sea Food', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/sea_food.jpg?w=96&q=75' },
    { name: 'South Indian', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/south_indian.jpg?w=96&q=75' },
    { name: 'Tandoori', image: 'https://akam.cdn.jdmagicbox.com/images/icons/website/rsthumb/tandoori.jpg?w=96&q=75' },
  ];

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: '#f0f2f5' }}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Paper elevation={0} sx={{ borderRadius: 2, overflow: 'hidden', backgroundColor: 'white' }}>
          {/* Hero Banner */}
          <Box
            component="img"
            src="https://www.justdial.com/web-images/b_89.jpg?w=3840&q=75"
            alt="Restaurant Banner"
            sx={{ width: '100%', height: { xs: 150, sm: 210 }, objectFit: 'cover' }}
          />

          {/* Indian Flavors Section */}
          <Box sx={{ p: 3 }}>
            <Typography variant="h5" fontWeight="semibold" gutterBottom>
              Indian Flavours
            </Typography>
            <Grid container spacing={2}>
              {categories.map((category, index) => (
                <Grid item xs={6} sm={4} md={3} lg={2} key={index}>
                  {category.name === 'Pure Veg' ? (
                    // Use React Router Link for Pure Veg
                    <Link to="/Restaurantlisting" style={{ textDecoration: 'none' }}>
                      <Button
                        fullWidth
                        sx={{
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          backgroundColor: 'grey.100',
                          borderRadius: 1,
                          p: 1,
                          '&:hover': {
                            backgroundColor: 'grey.200',
                          }
                        }}
                      >
                        <Box
                          component="img"
                          src={category.image}
                          alt={category.name}
                          sx={{ width: 40, height: 40, borderRadius: 1, mr: 1 }}
                        />
                        <Box sx={{ textAlign: 'left' }}>
                          <Typography variant="body2" fontWeight="medium">
                            {category.name}
                          </Typography>
                          {category.subtitle && (
                            <Typography variant="caption" color="text.secondary">
                              {category.subtitle}
                            </Typography>
                          )}
                        </Box>
                      </Button>
                    </Link>
                  ) : (
                    // Regular button for other categories
                    <Button
                      fullWidth
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        backgroundColor: 'grey.100',
                        borderRadius: 1,
                        p: 1,
                        '&:hover': {
                          backgroundColor: 'grey.200',
                        }
                      }}
                    >
                      <Box
                        component="img"
                        src={category.image}
                        alt={category.name}
                        sx={{ width: 40, height: 40, borderRadius: 1, mr: 1 }}
                      />
                      <Box sx={{ textAlign: 'left' }}>
                        <Typography variant="body2" fontWeight="medium">
                          {category.name}
                        </Typography>
                        {category.subtitle && (
                          <Typography variant="caption" color="text.secondary">
                            {category.subtitle}
                          </Typography>
                        )}
                      </Box>
                    </Button>
                  )}
                </Grid>
              ))}
            </Grid>   
            <FloatingIcon />
          </Box>

          {/* Footer Content */}
          <Footer />
         

          {/* Copyright */}
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              Copyrights 2008-25. All Rights Reserved.{' '}
              <MuiLink href="#" color="inherit" underline="hover">Privacy</MuiLink> |{' '}
              <MuiLink href="#" color="inherit" underline="hover">Terms</MuiLink> |{' '}
              <MuiLink href="#" color="inherit" underline="hover">Infringement</MuiLink>
            </Typography>
          </Box>
        </Paper>
      </Container>

      
    </Box>
  );
};

export default Restaurantcategory;
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Grid,
  Chip,
  Button,
  Tabs,
  Tab,
  Divider,
  IconButton,
  Rating,
  Checkbox,
  FormControlLabel,
  Paper,
  useTheme,
  useMediaQuery,
  Card,
  CardMedia,
  CardActions,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Fab
} from '@mui/material';
import {
  Phone as PhoneIcon,
  WhatsApp as WhatsAppIcon,
  ShoppingCart as CartIcon,
  Star as StarIcon,
  Menu as MenuIcon,
  PhotoCamera as CameraIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  ContentCopy as CopyIcon,
  Email as EmailIcon,
  Share as ShareIcon,
  Edit as EditIcon,
  Directions as DirectionsIcon,
  Sms as SmsIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon
} from '@mui/icons-material';
import Footer from './Footer'; // Assuming you have a Footer component
import FloatingIcon from './FloatingIcon'; // Assuming you have a FloatingIcon component
import Header from './Header'; // Assuming you have a Header component
import HoverRating from './ReviewStar';

// Tab Panel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

// Image Carousel Component
const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    "https://content.jdmagicbox.com/comp/neemuch/b4/9999p7423.7423.170927144133.y3b4/catalogue/hotel-rajasthani-neemuch-city-neemuch-restaurants-617xrf8tby.jpg?w=2048&q=75",
    "https://content.jdmagicbox.com/comp/neemuch/b4/9999p7423.7423.170927144133.y3b4/catalogue/hotel-rajasthani-neemuch-city-neemuch-restaurants-9n8c2iwgcu.jpg?w=2048&q=75",
    "https://content.jdmagicbox.com/comp/neemuch/b4/9999p7423.7423.170927144133.y3b4/catalogue/hotel-rajasthani-neemuch-city-neemuch-restaurants-psys8s1pmf.jpg?w=2048&q=75",
    "https://images.jdmagicbox.com/comp/neemuch/b4/9999p7423.7423.170927144133.y3b4/catalogue/hotel-rajasthani-neemuch-city-neemuch-restaurants-8lidilg9id.jpg"
  ];

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <Box sx={{ position: 'relative', width: '1130px', height: 300, mb: 2 }}>
      <CardMedia
        component="img"
        height="320"
        image={images[currentIndex]}
        alt="Hotel Rajasthan"
        sx={{ objectFit: 'cover', borderRadius: 1 }}
      />
      <IconButton 
        sx={{ 
          position: 'absolute', 
          left: 10, 
          top: '50%', 
          backgroundColor: 'rgba(255,255,255,0.7)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,0.9)' }
        }}
        onClick={prevImage}
      >
        <ChevronLeftIcon />
      </IconButton>
      <IconButton 
        sx={{ 
          position: 'absolute', 
          right: 10, 
          top: '50%', 
          backgroundColor: 'rgba(255,255,255,0.7)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,0.9)' }
        }}
        onClick={nextImage}
      >
        <ChevronRightIcon />
      </IconButton>
      <Box sx={{ position: 'absolute', bottom: 10, right: 10, display: 'flex' }}>
        {images.map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: index === currentIndex ? 'primary.main' : 'grey.400',
              mx: 0.5
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

// Main Component
const JustDialHotelPage = () => {
  const [value, setValue] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
    <Header />
    <Box sx={{ flexGrow: 1 }}>

      {/* Breadcrumb */}
      <Container maxWidth="lg" sx={{ mt: 2, mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Neemuch &gt; Restaurants in Neemuch &gt; Hotel Rajasthani
        </Typography>
      </Container>

      {/* Main Content */}
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {/* Hotel Info Section */}
          <Grid item xs={12} md={8}>
            {/* Image Carousel at the top */}
            <ImageCarousel />
            
            <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h4" component="h1" gutterBottom>
                    Hotel Rajasthani
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', mb: 1 }}>
                    <Rating value={4.25} precision={0.25} readOnly size="small" />
                    <Typography variant="body2" sx={{ ml: 1, mr: 2 }}>
                      8.5/10
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      2,027 Ratings
                    </Typography>
                    <Button variant="outlined" size="small" sx={{ ml: 2 }}>
                      Claim this business
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', mb: 2 }}>
                    <Chip icon={<LocationIcon />} label="Neemuch" size="small" sx={{ mr: 1, mb: 1 }} />
                    <Chip label="Open until 10:00 pm" size="small" color="success" sx={{ mr: 1, mb: 1 }} />
                    <Chip label="Pure Veg" size="small" sx={{ mr: 1, mb: 1 }} />
                    <Chip label="Price for two ₹ 300" size="small" sx={{ mb: 1 }} />
                  </Box>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Grid container spacing={1} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={4}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<PhoneIcon />}
                    sx={{ py: 1 }}
                  >
                    Show Number
                  </Button>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<CartIcon />}
                    sx={{ py: 1 }}
                  >
                    Order Online
                  </Button>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<WhatsAppIcon />}
                    sx={{ py: 1 }}
                  >
                    WhatsApp
                  </Button>
                </Grid>
              </Grid>
            </Paper>

            {/* Tabs Section */}
            <Paper elevation={2}>
              <Tabs
                value={value}
                onChange={handleChange}
                variant={isMobile ? "scrollable" : "fullWidth"}
                scrollButtons="auto"
                aria-label="hotel information tabs"
              >
                <Tab label="Overview" />
                <Tab label="Menu" />
                <Tab label="Quick Info" />
                <Tab label="Services" />
                <Tab label="Photos" />
                <Tab label="Explore" />
                <Tab label="Reviews" />
              </Tabs>
              <Divider />
              
              {/* Overview Tab Content */}
              <TabPanel value={value} index={0}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Contact
                  </Typography>
                  <Button variant="outlined" startIcon={<PhoneIcon />} sx={{ mr: 1, mb: 1 }}>
                    Show Number
                  </Button>
                </Box>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Address
                  </Typography>
                  <Typography variant="body2" paragraph>
                    Near Mahindra Showroom, Jamuniya Kalan, Minov Road-458441
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <Button variant="outlined" startIcon={<DirectionsIcon />} size="small">
                      Get Directions
                    </Button>
                    <Button variant="outlined" startIcon={<CopyIcon />} size="small">
                      Copy
                    </Button>
                  </Box>
                </Box>
                
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TimeIcon sx={{ mr: 1, color: 'success.main' }} />
                    <Typography variant="body2">Open until 11:00 pm</Typography>
                  </Box>
                  <Button variant="text" size="small" sx={{ mr: 1 }}>
                    Suggest New Timings
                  </Button>
                </Box>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Get Info via SMS/Email
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    <Button variant="outlined" startIcon={<SmsIcon />} size="small">
                      SMS
                    </Button>
                    <Button variant="outlined" startIcon={<EmailIcon />} size="small">
                      Email
                    </Button>
                    <Button variant="outlined" startIcon={<ShareIcon />} size="small">
                      Share
                    </Button>
                  </Box>
                  <Button variant="text"  size="small" sx={{ mr: 1 }}>
                    <HoverRating />
                  </Button>
                  <Button variant="text" startIcon={<EditIcon />} size="small">
                    Edit this listing
                  </Button>
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Quick Information
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" fontWeight="bold">
                        Cuisines
                      </Typography>
                      <Typography variant="body2">
                        Punjabi, North Indian, Modern Indian
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" fontWeight="bold">
                        Type
                      </Typography>
                      <Typography variant="body2">
                        Delivery, Dine-In, Casual Dining, Take Away, Bhojanaiya
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" fontWeight="bold">
                        Average Cost
                      </Typography>
                      <Typography variant="body2">
                        Price For Two: ₹ 300
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </TabPanel>
              
              <TabPanel value={value} index={1}>
                <Typography variant="h6" gutterBottom>
                  Menu
                </Typography>
                <Typography variant="body2">
                  Connect with 19.3 Crore+ Buyers on Justdial
                </Typography>
              </TabPanel>

              <TabPanel value={value} index={4}>
                <Typography variant="h6" gutterBottom>
                  Photos
                </Typography>
                <Grid container spacing={2}>
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <Grid item xs={6} sm={4} key={item}>
                      <Card>
                        <CardMedia
                          component="img"
                          height="140"
                          image={`https://via.placeholder.com/300x140?text=Photo+${item}`}
                          alt={`Hotel Rajasthan Photo ${item}`}
                        />
                        <CardActions>
                          <IconButton size="small">
                            <FavoriteIcon />
                          </IconButton>
                          <IconButton size="small">
                            <CommentIcon />
                          </IconButton>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </TabPanel>
              
              {/* Other tab panels would go here */}
            </Paper>
          </Grid>
          </Grid>
          </Container>
      <FloatingIcon />
      {/* Footer Section */}
      <Footer />

    </Box>

</>
  );
}

export default JustDialHotelPage;

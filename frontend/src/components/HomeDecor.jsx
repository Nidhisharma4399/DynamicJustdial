import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Typography,
  Button,
  Rating,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useTheme,
  alpha,
  styled
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  ArrowForward as ArrowForwardIcon,
  Star as StarIcon,
  Close as CloseIcon,
  Chair as ChairIcon,
  Home as HomeIcon,
  Lightbulb as LightIcon,
  Restaurant as DiningIcon,
  DesignServices as DesignIcon
} from '@mui/icons-material';
import Header from './Header';
import Footer from './Footer';
import FloatingIcon from './FloatingIcon';

// Styled components for enhanced UI
const CategoryCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
  },
}));

const HomeDecorPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const theme = useTheme();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const categories = [
    { name: 'Room Furniture', icon: <ChairIcon />, count: 124 },
    { name: 'Furnishing', icon: <HomeIcon />, count: 89 },
    { name: 'Lamps & Lights', icon: <LightIcon />, count: 67 },
    { name: 'Kitchen & Dining', icon: <DiningIcon />, count: 102 },
    { name: 'Interior Designers', icon: <DesignIcon />, count: 45 },
  ];

  const featuredItems = [
    {
      id: 1,
      name: 'Modern Sofa Set',
      category: 'Room Furniture',
      price: '$1,299',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Elegant Pendant Lamp',
      category: 'Lamps & Lights',
      price: '$249',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      isNew: true
    },
    {
      id: 3,
      name: 'Dining Table Set',
      category: 'Kitchen & Dining',
      price: '$899',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      discount: 10
    },
    {
      id: 4,
      name: 'Premium Curtains',
      category: 'Furnishing',
      price: '$179',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      isNew: true
    },
  ];

  // Use a dedicated banner image
  const bannerImage = 'https://www.justdial.com/web-images/b_297.jpg?w=3840&q=75';

  const drawer = (
    <Box sx={{ textAlign: 'center', width: 280 }}>
      {/* Banner with reliable image source */}
      <Box
        sx={{
          width: "100%",
          height: 120,
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bannerImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '1.2rem'
        }}
      >
        Justdid Home Decor
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: theme.palette.primary.main }}>
          Justdid
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        <ListItem sx={{ fontWeight: 'bold', bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
          <ListItemText primary="Search All Category" />
        </ListItem>
        {categories.map((item) => (
          <ListItem key={item.name} component="div">
            <ListItemIcon sx={{ color: theme.palette.primary.main }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.name} />
            <Chip label={item.count} size="small" variant="outlined" />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* App Bar */}
      <Header onMenuClick={handleDrawerToggle} />

      {/* Navigation Drawer */}
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>

        <Box sx={{ display: { xs: 'none', sm: 'flex' }, mb: 3 }}>
          <Typography variant="h6" component="h1" sx={{ fontWeight: 'bold', mr: 2 }}>
            All Filters : 
          </Typography>
          <Chip label="All " variant={selectedCategory === 'All' ? 'filled' : 'outlined'} onClick={() => setSelectedCategory('All')} sx={{ mr: 1 }} />
          {categories.map(cat => (
            <Chip 
              key={cat.name} 
              label={cat.name} 
              variant={selectedCategory === cat.name ? 'filled' : 'outlined'} 
              onClick={() => setSelectedCategory(cat.name)}
              sx={{ mr: 1 }}
            />
          ))}
        </Box>

        {/* Category Cards */}
        <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 4, mb: 2 }}>
          Shop by Category
        </Typography>
        
        <Grid container spacing={3}>
          {categories.map((category, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <CategoryCard>
                <CardMedia
                  component="div"
                  sx={{
                    pt: '60%',
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: theme.palette.primary.main,
                    fontSize: 48
                  }}
                >
                  {category.icon}
                </CardMedia>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Typography gutterBottom variant="h6" component="h2">
                    {category.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {category.count} products
                  </Typography>
                  <Button 
                    variant="outlined" 
                    size="small" 
                    endIcon={<ArrowForwardIcon />}
                    sx={{ mt: 1 }}
                  >
                    Explore
                  </Button>
                </CardContent>
              </CategoryCard>
            </Grid>
          ))}
        </Grid>

        {/* Featured Products */}
        <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 4, mb: 2, display: 'flex', alignItems: 'center' }}>
          <StarIcon sx={{ mr: 1, color: theme.palette.warning.main }} /> Featured Products
        </Typography>
        
        <Grid container spacing={3}>
          {featuredItems.map((item) => (
            <Grid item xs={12} sm={6} lg={3} key={item.id}>
              <CategoryCard>
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
                    }}
                  />
                  <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                    {item.isNew && (
                      <Chip label="New" color="success" size="small" sx={{ mb: 1 }} />
                    )}
                    {item.discount && (
                      <Chip label={`${item.discount}% OFF`} color="error" size="small" />
                    )}
                  </Box>
                  <IconButton sx={{ position: 'absolute', bottom: 8, right: 8, backgroundColor: 'white' }} size="small">
                    <FavoriteIcon fontSize="small" />
                  </IconButton>
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {item.category}
                  </Typography>
                  <Typography gutterBottom variant="h6" component="h2">
                    {item.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Rating value={item.rating} precision={0.5} size="small" readOnly />
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      ({item.rating})
                    </Typography>
                  </Box>
                  <Typography variant="h6" color="primary.main">
                    {item.price}
                  </Typography>
                </CardContent>
              </CategoryCard>
            </Grid>
          ))}
        </Grid>
        
        <FloatingIcon />
      </Container>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default HomeDecorPage;
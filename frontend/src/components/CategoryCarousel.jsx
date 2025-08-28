import React from 'react';
import { Box, Container, Typography, Button, Menu, MenuItem, TextField, InputAdornment, Grid, Card, CardContent, CardMedia, Chip, Divider, Stack, Link } from '@mui/material';
import { styled } from '@mui/material/styles';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HandshakeIcon from '@mui/icons-material/Handshake';
import PublicIcon from '@mui/icons-material/Public';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import WorkIcon from '@mui/icons-material/Work';
import MovieIcon from '@mui/icons-material/Movie';
import SpaIcon from '@mui/icons-material/Spa';
import BuildIcon from '@mui/icons-material/Build';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import JustdialHeader from './JustdialHeader'; // Import the header component

const StyledCard = styled(Card)(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  '& .overlay': {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(14, 119, 205, 0.6)',
  },
  '& .content': {
    position: 'relative',
    zIndex: 1,
    color: theme.palette.common.white,
    textAlign: 'center',
    padding: theme.spacing(2),
  },
}));

const CategoryCarousel = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const services = [
    { icon: <HandshakeIcon />, title: 'B2B', description: 'Experience the ultimate B2B portal by Justdial. You can explore countless diverse categories, innumerable top-quality vendors, and an unmatched wholesale experience...' },
    { icon: <PublicIcon />, title: 'All India', description: 'Elevate your search for B2B requisites. From lead generation to promoting and selling products/services...' },
    { icon: <LocalShippingIcon />, title: 'Packers and Movers', description: 'Find the best deals on the most reliable packers and movers. Get quotes from multiple agencies, read reviews...' },
    { icon: <RestaurantIcon />, title: 'Order Food Online', description: 'Just three clicks away from placing an order. Explore cuisines, read reviews, and order online.' },
    { icon: <WorkIcon />, title: 'Jobs', description: 'Connect job seekers and employers. Filter by industry, location, and experience.' },
    { icon: <MovieIcon />, title: 'Movies', description: 'Book tickets, view movie details, trailers, cast, and ratings for better choices.' },
    { icon: <SpaIcon />, title: 'Spa & Salon', description: 'Book your pampering session online and skip the waiting time.' },
    { icon: <BuildIcon />, title: 'Repair & Services', description: 'Be it AC repair or car service, get the best deals with verified service providers.' },
    { icon: <MedicalServicesIcon />, title: 'Doctor Appointment', description: 'Easily find doctors, view their reviews, and book appointments online.' },
  ];

  // Dummy Data
  const trendingSearches = [
    { title: "Coffee Shops", img: "https://via.placeholder.com/150" },
    { title: "B Ed Colleges", img: "https://via.placeholder.com/150" },
    { title: "Sweet Shops", img: "https://via.placeholder.com/150" },
    { title: "Night Clubs", img: "https://via.placeholder.com/150" },
  ];

  const movies = [
    {
      title: "Coolie The Powerhouse (Hindi Movie)",
      img: "https://via.placeholder.com/200x300",
      lang: "Hindi - 2D",
      rating: "70%",
    },
    {
      title: "War 2 (Hindi Movie)",
      img: "https://via.placeholder.com/200x300",
      lang: "Hindi - 2D",
      rating: "34%",
    },
    {
      title: "Mahavatar Narsimha (Animated Hindi Movie)",
      img: "https://via.placeholder.com/200x300",
      lang: "Hindi - 2D",
      rating: "86%",
    },
  ];


  return (
    <>
      <JustdialHeader />
      <Box sx={{ mt: 8, p: 1 }}>
        <Container>
          <Typography variant="h5" gutterBottom>
            Search Across 5.9 Crore +
            <Typography component="span" color="primary" variant="inherit">
              {' Product & Services'}
            </Typography>
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 2 }}>
            <TextField
              placeholder="Select Location"
              sx={{ height:20}}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnIcon color="primary" />
                  </InputAdornment>
                ),
              }}
              variant="outlined"
            />
            <TextField
              placeholder="Search for Packers and Movers"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              }}
              variant="outlined"
              fullWidth
            />
          </Stack>
          <Grid container spacing={2}>
            <Grid item xs={12} sx={{ height: 250 , width:500,overflow:'auto' }}>
              <Card>
                <CardMedia
                  component="img"
                  height="240"
                  image="https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_interiordesigners_2024.webp"
                  alt="Interior Designers"
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}> 
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sx={{ md: 6 }}>
              <Stack direction="row" spacing={1} sx={{ pb: 2 , Width:200 }}>
                {[
                  { title: 'B2B', subtitle: 'Quick Quotes', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/b2b_square_hotkey.webp?w=2048&q=75', bgColor: '#0076D7' },
                  { title: 'REPAIRS & SERVICES', subtitle: 'Get Nearest Vendor', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/repair_square_hotkey.webp?w=2048&q=75', bgColor: '#2654A1' },
                  { title: 'REAL ESTATE', subtitle: 'Finest Agents', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/realestate_square_hotkey.webp?w=2048&q=75', bgColor: '#6769D0' },
                  { title: 'DOCTORS', subtitle: 'Book Now', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/doctor_square_hotkey.webp?w=2048&q=75', bgColor: '#008561' },
                ].map((item, index) => (
                  <StyledCard key={index} sx={{ minWidth: 100, backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundColor: item.bgColor }}>
                    <Box className="overlay" />
                    <Box className="content">
                      <Typography variant="h6">{item.title}</Typography>
                      <Typography variant="body2">{item.subtitle}</Typography>
                    </Box>
                  </StyledCard>
                ))}
              </Stack>
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {[
              { title: 'Restaurants', icon: 'https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/restaurant-2022.svg?w=96&q=75' },
              { title: 'Hotels', icon: 'https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/hotel-2022.svg?w=96&q=75' },
            ].map((item, index) => (
              <Grid item xs={6} sx={{ sm: 3, md: 1.2 }} key={index}>
                <Button fullWidth sx={{ flexDirection: 'column' }}>
                  <img src={item.icon} alt={item.title} height="48" />
                  <Typography variant="caption" sx={{ mt: 1 }}>{item.title}</Typography>
                </Button>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ position: 'fixed', right: 16, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button variant="contained" color="primary">Advertise</Button>
            <Button variant="contained" color="primary">Free Listing</Button>
          </Box>
          <Grid container spacing={2} sx={{ mt: 4 }}>
            {[
              {
                title: 'Wedding Requisites',
                items: [
                  { title: 'Banquet Halls', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banquethalls_rectangle_2024.webp?w=640&q=75' },
                  { title: 'Bridal Requisite', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bridalrequisite_rectangle_2024.webp?w=640&q=75' },
                  { title: 'Caterers', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/caterers_rectangle_2024.webp?w=640&q=75' },
                ],
              },
              {
                title: 'Beauty & Spa',
                items: [
                  { title: 'Beauty Parlours', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/beautyparlours_rectangle_2024.webp?w=640&q=75' },
                  { title: 'Spa & Massages', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/spamassages_rectangle_2024.webp?w=640&q=75' },
                  { title: 'Salons', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/salons_rectangle_2024.webp?w=640&q=75' },
                ],
              },
            ].map((section, index) => (
              <Grid item xs={12} sx={{ md: 6 }} key={index}>
                <Typography variant="h6" gutterBottom>{section.title}</Typography>
                <Grid container spacing={2} justifyContent="center">
                  {section.items.map((item, idx) => (
                    <Grid item xs={4} key={idx}>
                      <Card>
                        <CardMedia component="img" height="100" image={item.image} alt={item.title} />
                        <CardContent>
                          <Typography variant="body2" align="center">{item.title}</Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Bills & Recharge</Typography>
            <Typography variant="body2" color="text.secondary">Pay your bills & recharge instantly with Justdial</Typography>
            <Link href="#" color="primary">Explore More</Link>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {[
                { title: 'Mobile', icon: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_mobile.svg?w=128&q=75' },
                { title: 'Electricity', icon: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_electricity.svg?w=128&q=75' },
              ].map((item, index) => (
                <Grid item xs={4} sx={{ sm: 2 }} key={index}>
                  <Box sx={{ textAlign: 'center' }}>
                    <img src={item.icon} alt={item.title} height="64" />
                    <Typography variant="body2">{item.title}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">Trending Searches Near You</Typography>
              <Chip label="NEW" color="error" size="small" />
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Stay updated with the latest local trends.</Typography>
            <Grid container spacing={2} sx={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
              {[
                { title: 'Archery Classes', image: 'https://via.placeholder.com/256?text=Archery+Classes' }, // Replaced local image
                { title: 'Digital Marketing Services', image: 'https://content.jdmagicbox.com/comp/def_content/ncat_id/10948367.jpg?w=256&q=75' },
              ].map((item, index) => (
                <Grid item xs={12} sx={{ sm: 6, md: 4, lg: 3, minWidth: 250 }} key={index}>
                  <Card>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CardMedia component="img" sx={{ width: '40%' }} image={item.image} alt={item.title} />
                      <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold">{item.title}</Typography>
                        <Link href="#" color="primary">Explore <ArrowForwardIcon fontSize="small" /></Link>
                      </CardContent>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Latest Movies & Review</Typography>
            <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 2 }}>
              {[
                { title: 'Sitaare Zameen Par', image: 'https://images.jdmagicbox.com/movies/centralized_161987892025_06_06_05_14_13_220.jpg?w=2048&q=75', rating: '80%', lang: 'Hindi • 2D' },
                { title: 'Maa (2025)', image: 'https://images.jdmagicbox.com/movies/centralized_161833792025_06_12_01_40_24_220.jpg?w=2048&q=75', rating: '20%', lang: 'Hindi • 2D' },
              ].map((movie, index) => (
                <Box sx={{ minWidth: 180, position: 'relative' }} key={index}>
                  <CardMedia component="img" image={movie.image} alt={movie.title} sx={{ borderRadius: 1 }} />
                  <Chip label={movie.rating.includes('80') ? '👍 80%' : '👎 20%'} sx={{ position: 'absolute', top: 8, right: 8 }} />
                  <Typography variant="subtitle2" fontWeight="medium" sx={{ mt: 1 }}>{movie.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{movie.lang}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">Rainy Day Essentials</Typography>
              <Chip label="SEASONAL" color="error" size="small" />
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Discover wide range of rainy collection</Typography>
            <Grid container spacing={2} sx={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
              {[
                { title: 'Plumbers', image: 'https://content.jdmagicbox.com/comp/def_content/ncat_id/10378025.jpg?w=256&q=75' },
                { title: 'Waterproofing Contractors', image: 'https://content.jdmagicbox.com/comp/def_content/ncat_id/10533854.jpg?w=256&q=75' },
              ].map((item, index) => (
                <Grid item xs={12} sx={{ sm: 6, md: 4, lg: 3, minWidth: 250 }} key={index}>
                  <Card>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CardMedia component="img" sx={{ width: '40%' }} image={item.image} alt={item.title} />
                      <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold">{item.title}</Typography>
                        <Link href="#" color="primary">Explore <ArrowForwardIcon fontSize="small" /></Link>
                      </CardContent>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Explore Top Tourist Places</Typography>
            <Grid container spacing={2} sx={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
              {[
                { title: 'Udaipur', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Udaipur.png?t=1?w=256&q=75' },
                { title: 'Ahmedabad', image: 'https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Ahmedabad.png?t=1?w=256&q=75' },
              ].map((item, index) => (
                <Grid item xs={12} sx={{ sm: 6, md: 4, lg: 3, minWidth: 250 }} key={index}>
                  <Card>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CardMedia component="img" sx={{ width: '40%' }} image={item.image} alt={item.title} />
                      <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold">{item.title}</Typography>
                        <Link href="#" color="primary">Explore <ArrowForwardIcon fontSize="small" /></Link>
                      </CardContent>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5">Popular Searches</Typography>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {[
                { title: 'Schools', image: 'https://content.jdmagicbox.com/comp/def_content/ncat_id/10422444.jpg?fit=around%7C350:350&crop=350:350;*,*' },
                { title: 'Car Rental', image: 'https://content.jdmagicbox.com/comp/def_content/ncat_id/10076456.jpg?fit=around%7C350:350&crop=350:350;*,*' },
              ].map((item, index) => (
                <Grid item xs={12} sx={{ md: 3 }} key={index}>
                  <Card>
                    <CardMedia component="img" height="140" image={item.image} alt={item.title} />
                    <CardContent>
                      <Typography variant="h6">{item.title}</Typography>
                      <Button variant="contained" color="primary">Explore</Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5">Recent Activity</Typography>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {[
                { title: 'Kayakalp International', reviewer: 'Pradeep Bachav', review: 'Main Kurla mein rahta hoon shaadi se pehle main aata tha. Bahut pareshan tha...', image: 'https://images.jdmagicbox.com/v2/comp/mumbai/q7/022pxx22.xx22.210211143811.n8q7/catalogue/kaya-kalp-international-health-clinics-dadar-west-mumbai-ayurvedic-clinics-0eatnyhg2q.jpg' },
                { title: 'Dr. L. A. Dongarwar', reviewer: 'Pawan Jaiswal', review: 'Dr. Dongarwar is a great doctor! He helps with many health problems...', image: 'https://images.jdmagicbox.com/v2/comp/mumbai/q7/022pxx22.xx22.210211143811.n8q7/catalogue/kaya-kalp-international-health-clinics-dadar-west-mumbai-ayurvedic-clinics-0eatnyhg2q.jpg' },
              ].map((item, index) => (
                <Grid item xs={12} sx={{ md: 4 }} key={index}>
                  <Card>
                    <CardMedia component="img" height="140" image={item.image} alt={item.title} />
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h6">{item.title}</Typography>
                        <Chip label="WhatsApp" color="success" size="small" />
                      </Box>
                      <Typography variant="body2" color="text.secondary">{item.reviewer}</Typography>
                      <Typography variant="body2">★★★★★</Typography>
                      <Typography variant="body2">{item.review}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Button variant="outlined" color="primary">Load More</Button>
            </Box>
          </Box>
          <Box component="footer" sx={{ mt: 4, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="body2" fontWeight="medium">Follow us on</Typography>
                <FacebookIcon color="primary" />
                <YouTubeIcon sx={{ color: 'red' }} />
                <InstagramIcon sx={{ color: 'red' }} />
                <LinkedInIcon color="primary" />
                <TwitterIcon />
              </Stack>
              <Stack direction="row" spacing={2}>
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" height="40" />
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" height="40" />
              </Stack>
            </Stack>
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6">Popular Categories</Typography>
              <Typography variant="body2" color="text.secondary">
                Body Massage Centers | Cinema Halls | Schools | Beauty Spas | Dermatologists | Hospitals | …
              </Typography>
              <Typography variant="h6" sx={{ mt: 2 }}>Trending Searches</Typography>
              <Typography variant="body2" color="text.secondary">
                Real Estate Agents | Book Shops | Aadhaar Card Agents | Yoga Classes | …
              </Typography>
            </Box>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6">Some of our services that will prove useful to you on a day-to-day basis are :</Typography>
              <Grid container spacing={2} sx={{ mt: 2 }}>
                {services.map((item, index) => (
                  <Grid item xs={12} sx={{ md: 4 }} key={index}>
                    <Card>
                      <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        {item.icon}
                        <Typography variant="h6" sx={{ mt: 1 }}>{item.title}</Typography>
                        <Typography variant="body2" color="text.secondary">{item.description}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6">One-Stop for All Local Businesses, Services, & Stores Nearby Across India</Typography>
              <Typography variant="body2" color="text.secondary">
                Welcome to Justdial, your 'one stop shop' for all local services. Reach out to us at 8888888888...
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We provide address and contact details for all business sectors—Hotels, Restaurants, Auto Care, and more...
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Our 'Free Listing' feature helps businesses get discovered. Use our app, web, or SMS to explore best deals and reviews.
              </Typography>
            </Box>
            <Divider sx={{ my: 4 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} sx={{ md: 3 }}>
                <Typography variant="h6">Quick Links</Typography>
                <Stack spacing={1}>
                  {['About us', 'Investor Relations', 'We\'re hiring', 'Customer Care', 'Free Listing', 'What\'s New', 'Report a Bug', 'B2B Sitemap', 'Sitemap', 'Advertise', 'Media', 'Testimonials', 'Feedback', 'Business Badge', 'JD Collection', 'Client Success Videos', 'B2B India Sitemap', 'Return & Exchange Policy'].map((link, index) => (
                    <Link href="#" key={index} color="text.secondary" underline="hover">{link}</Link>
                  ))}
                </Stack>
              </Grid>
              <Grid item xs={12} sx={{ md: 9 }}>
                <Typography variant="h6">JD Verticals</Typography>
                <Grid container spacing={1}>
                  {['B2B', 'Advertising & PR', 'All India', 'Doctors', 'Bills & Recharge', 'Accommodation', 'Beauty & Personal Care', 'Agriculture', 'Apparel', 'Astrology', 'Chemicals', 'Construction & Real Estate', 'Education', 'Electronics', 'Engineering', 'Entertainment', 'Events & Wedding', 'Furniture', 'Jewellery', 'Home & Garden', 'Housekeeping', 'Industrial Plants', 'IT Components', 'Food & Beverage', 'Health & Medical', 'Luggage & Bags', 'Office Supplies', 'Packaging & Printing', 'Pet & Pet Supplies', 'Placements', 'Lights & Lighting', 'Restaurant', 'Rubber & Plastics', 'Security & Protection', 'Textile & Leather', 'Transportation', 'Travel', 'Watches & Eyewear', 'Toys & Games', 'Sports & Entertainment', 'Public', 'Cricket', 'Automobiles', 'Electronic Component'].map((vertical, index) => (
                    <Grid item xs={6} sx={{ sm: 4, md: 3 }} key={index}>
                      <Typography variant="body2" color="text.secondary">{vertical}</Typography>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default CategoryCarousel;
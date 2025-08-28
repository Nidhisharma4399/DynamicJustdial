import React, { useEffect, useState } from "react";
import LocationSearch from "./LocationSearch";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Avatar,
  Container,
  IconButton,
  Rating,
  Badge,
} from "@mui/material";
import { LocationOn, Search as SearchIcon, Mic } from "@mui/icons-material";
import SecurityUpdateIcon from "@mui/icons-material/SecurityUpdate";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import PublicIcon from "@mui/icons-material/Public";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import WorkIcon from "@mui/icons-material/Work";
import MovieIcon from "@mui/icons-material/Movie";
import SpaIcon from "@mui/icons-material/Spa";
import BuildIcon from "@mui/icons-material/Build";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import PaymentIcon from "@mui/icons-material/Payment";
import Footer from "./Footer";
import FloatingIcon from "./FloatingIcon";
import Header from "./Header";
import SearchBusiness from "./SearchBussiness";
import axios from "axios";
import { BaseUrl } from "../../library/helper";

const RecentActivitySection = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [categories, setCategories] = useState([]); 



const categoryRoutes = {
  "Restaurants": "/RestroList",
  "Food Options": "/RestroFoodOptions",
  "Restaurant Listing": "/Restaurantlisting",
  "Hotel Listing": "/Hotellisting",
  "Rajasthani Restaurant": "/RajasthaniRestaurant",
  "Beauty Spa": "/BeautySpa",
  "Beauty Parlour": "/BeautyParlour1",
  "Home Decor": "/HomeDecorPage",
  "Caterer": "/caterer",
  "Wedding Planning": "/WeddingPlanning",
};


  // 🔹 fetch categories from Strapi
  useEffect(() => {
    axios
      .get(`${BaseUrl}/api/bussinesscategories`)
      .then((res) => {
        const data = res?.data?.data || [];
        const formatted = data.map((item) => ({
          id: item.id,
          name: item?.name,
          img: item?.imgurl || "https://via.placeholder.com/100",
          route: categoryRoutes[item?.name] || null,
        }));
        setCategories(formatted);
      })
      .catch((err) => {
        console.error("Category Fetch Error:", err.response?.data || err.message);
      });
  }, []);

  const activities = [
    {
      title: "Kayakalp International",
      image: "https://images.jdmagicbox.com/v2/comp/mumbai/q7/022pxx22.xx22.210211143811.n8q7/catalogue/kaya-kalp-international-health-clinics-dadar-west-mumbai-ayurvedic-clinics-0eatnyhg2q.jpg",
      reviewer: "Pradeep Bachav",
      rating: 5,
      review: "Main Kurla mein rahta hoon shaadi se pehle main aata tha. Bahut pareshan tha...",
      whatsapp: true,
    },
    {
      title: "Dr. L. A. Dongarwar",
      image: "https://images.jdmagicbox.com/v2/comp/mumbai/q7/022pxx22.xx22.210211143811.n8q7/catalogue/kaya-kalp-international-health-clinics-dadar-west-mumbai-ayurvedic-clinics-0eatnyhg2q.jpg",
      reviewer: "Pawan Jaiswal",
      rating: 5,
      review: "Dr. Dongarwar is a great doctor! He helps with many health problems...",
      whatsapp: true,
    },
    {
      title: "Dr. Suresh Patil's Clinic",
      image: "https://images.jdmagicbox.com/v2/comp/mumbai/b8/022pxx22.xx22.220120114820.c3b8/catalogue/dr-l-a-dongarwar-md-ayurveda-sexologist-kalyan-west-kalyan-sexologist-doctors-opmm1g9u4d.jpg",
      reviewer: "Dr. Rahul Yadav",
      rating: 5,
      review: "I recently visited this clinic and had a great experience. The staff was friendly...",
      whatsapp: true,
    },
  ];

  const loadMore = () => setVisibleCount((prev) => prev + 3);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
        Recent Activity
      </Typography>
      <Grid container spacing={3}>
        {activities.slice(0, visibleCount).map((activity, index) => (
          <Grid key={index}>
            <Card sx={{ height: "100%", borderRadius: 2, boxShadow: 1 }}>
              <CardMedia
                component="img"
                height="200"
                image={activity.image}
                alt={activity.title}
                sx={{ objectFit: "cover" }}
              />
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                  <Typography variant="h6" sx={{ mb: 0 }}>
                    {activity.title}
                  </Typography>
                  {activity.whatsapp && (
                    <Badge badgeContent="WhatsApp" color="success" sx={{ "& .MuiBadge-badge": { fontSize: "0.75rem" } }}>
                      <WhatsAppIcon sx={{ color: "green" }} />
                    </Badge>
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {activity.reviewer}
                </Typography>
                <Box sx={{ mb: 1 }}>
                  <Rating value={activity.rating} readOnly size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {activity.review}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      {visibleCount < activities.length && (
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Button variant="outlined" onClick={loadMore} sx={{ borderRadius: 20, px: 4, textTransform: "none", fontWeight: "bold" }}>
            Load More
          </Button>
        </Box>
      )}
    </Box>
  );
};

const ServiceSection = ({ title, data, onItemClick }) => (
  <Box
    sx={{
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      borderRadius: 2,
      p: 1,
      height: "100%",
    }}
  >
    <Typography variant="h6" sx={{ mb: 2 }}>
      {title}
    </Typography>
    <Box
      sx={{
        display: "flex",
        overflowX: "auto",
        gap: 3,
        pb: 1,
      }}
    >
      {data.map((item, i) => (
        <Card
          key={i}
          sx={{
            minWidth: 150,
            maxWidth: 150,
            flexShrink: 0,
            textAlign: "center",
            boxShadow: "none",
            borderRadius: 2,
            cursor: "pointer",
          }}
          onClick={() => onItemClick && onItemClick(item.name)}
        >
          <CardMedia
            component="img"
            image={item.img}
            alt={item.name}
            sx={{ height: 100, objectFit: "cover", borderRadius: 1 }}
          />
          <Typography variant="body2" sx={{ mt: 1 }}>
            {item.name}
          </Typography>
        </Card>
      ))}
    </Box>
  </Box>
);

export default function Homepage() {
  const navigate = useNavigate(); // Add useNavigate hook

  // Rotating text
  const rotatingItems = [
    "4.7 Crore+ Businesses",
    "Restaurants Near You",
    "Best Packers & Movers",
    "Top Salons & Spa's",
    "5.9 Crore+ Products & Services",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingItems.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  // Slider images
  const images = [
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_webflight_2024.webp",
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_loans_2024.webp",
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/mandapweb.png?t=1",
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_hotels_2024.webp",
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_packersmovers_2024.webp",
    "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banner_cctv_2024.webp",
  ];

  // 4 Grid images
  const gridItems = [
    {
      image: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/b2b_square_hotkey.webp?w=2048&q=75",
      title: "B2B",
      subtitle: "Quick Quotes",
      bgColor: "#0066cc",
    },
    {
      image: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/repair_square_hotkey.webp?w=2048&q=75",
      title: "REPAIRS & SERVICES",
      subtitle: "Get Nearest Vendor",
      bgColor: "#003f7f",
    },
    {
      image: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/realestate_square_hotkey.webp?w=2048&q=75",
      title: "REAL ESTATE",
      subtitle: "Finest Agents",
      bgColor: "#6f47d2",
    },
    {
      image: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/doctor_square_hotkey.webp?w=2048&q=75",
      title: "DOCTORS",
      subtitle: "Book Now",
      bgColor: "#009e60",
    },
  ];

  // Categories data
  const categories = [
    {
      name: "Restaurants",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/restaurant-2022.svg?w=96&q=75",
      route: "/RestroList",
    },
    {
      name: "Hotels",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/hotel-2022.svg?w=96&q=75",
      route: "/Hotellisting",
    },
    {
      name: "Beauty Spa",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/beauty.svg?w=96&q=75",
      route: "/BeautySpa",
    },
    {
      name: "Home Decor",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/homedecor.svg?w=96&q=75",
      route: "/HomeDecorPage",
    },
    {
      name: "Wedding Planning",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/hotkey_wedding_icon.gif?w=96&q=75",
      route: "/WeddingPlanning",
    },
    {
      name: "Education",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/education.svg?w=96&q=75",
    },
    {
      name: "Rent & Hire",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/renthire.svg?w=96&q=75",
    },
    {
      name: "Hospitals",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/hospital_2023.svg?w=96&q=75",
    },
    {
      name: "Contractors",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/contractor-2022.svg?w=96&q=75",
    },
    {
      name: "Pet Shops",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/pet_shops_2023.svg?w=96&q=75",
    },
    {
      name: "PG & Hostels",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/pg-hostels-rooms.svg?w=96&q=75",
    },
    {
      name: "Estate Agent",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/estate-agent.svg?w=96&q=75",
    },
    {
      name: "Event Organizers",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/eventorganizers.svg?w=96&q=75",
    },
    {
      name: "Courier Services",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/courier_2023.svg?w=96&q=75",
    },
    {
      name: "Loans",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/loans.svg?w=96&q=75",
    },
    {
      name: "Driving Schools",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/driving_school_2023.svg?w=96&q=75",
    },
    {
      name: "Gym",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/gym_2023.svg?w=96&q=75",
    },
    {
      name: "Packers & Movers",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/packers_movers_2023.svg?w=96&q=75",
    },
    {
      name: "Dentists",
      img: "https://akam.cdn.jdmagicbox.com/images/icons/newwap/newhotkey/dentist_2023.svg?w=96&q=75",
    },
    {
      name: "Popular Categories",
      img: "https://www.baldwinpl.org/wp-content/uploads/2017/03/Menu-Icon-2.png",
    },
  ];

  const WeddingRequisites = [
    {
      name: "Banquet Hall",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/banquethalls_rectangle_2024.webp",
    },
    {
      name: "Bridal Requisite",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bridalrequisite_rectangle_2024.webp",
    },
    {
      name: "Caterers",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/caterers_rectangle_2024.webp",
    },
  ];

  const beautySpa = [
    {
      name: "Beauty Parlour",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/beautyparlours_rectangle_2024.webp",
    },
    {
      name: "Spa & Massages",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/spamassages_rectangle_2024.webp",
    },
    {
      name: "Salons",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/salons_rectangle_2024.webp",
    },
  ];

  const repairsServices = [
    {
      name: "AC Services",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/hkim_acrepair.png",
    },
    {
      name: "Car Services",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/carservice_rectangle_2024.webp",
    },
    {
      name: "Bike Services",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bikeservice_rectangle_2024.webp",
    },
  ];

  const dailyNeeds = [
    {
      name: "Movies",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/hkim_movies.png",
    },
    {
      name: "Grocery",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/grocery_rectangle_2024.webp",
    },
    {
      name: "Electricians",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/electricians_rectangle_2024.webp",
    },
  ];

  const billsRecharge = [
    {
      name: "Mobile",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_mobile.svg?w=128&q=75",
    },
    {
      name: "Electricity",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_electricity.svg?w=128&q=75",
    },
    {
      name: "DTH",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_dth.svg?w=128&q=75",
    },
    {
      name: "Water",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_water.svg?w=128&q=75",
    },
    {
      name: "Gas",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_gas.svg?w=128&q=75",
    },
    {
      name: "Insurance",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_insurance.svg?w=128&q=75",
    },
  ];

  const travelBookings = [
    {
      name: "Flight",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_flight.svg?w=128&q=75",
    },
    {
      name: "Bus",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_bus.svg?w=128&q=75",
    },
    {
      name: "Train",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_train.svg?w=128&q=75",
    },
    {
      name: "Hotels",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_hotels.svg?w=128&q=75",
    },
    {
      name: "Car Rentals",
      img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bt_carhire.svg?w=128&q=75",
    },
  ];

  const trendingSearches = [
    {
      name: "Photo studio",
      img: "https://cdn2.hubspot.net/hubfs/2360104/Blog%20nPhoto/Photographer%20working%20with%20model%20in%20studio%20with%20equipments.jpeg",
    },
    {
      name: "Car Rental",
      img: "https://content.jdmagicbox.com/comp/def_content_category/car-rental-for-outstation/360-f-643648825-mrytlbucrwm4mdn6tntjb85koukzb2ro-car-rental-for-outstation-2-x2gaj.jpg",
    },
    {
      name: "Hospitals",
      img: "https://content.jdmagicbox.com/comp/def_content/hospitals/hospital-1-hospitals-26-lrxds.jpg",
    },
    {
      name: "Lawyer",
      img: "https://content.jdmagicbox.com/comp/def_content/lawyers/default-lawyers-2-250.jpg",
    },
    {
      name: "Restaurants",
      img: "https://media-cdn.tripadvisor.com/media/photo-m/1280/1c/6f/4a/25/dining-at-the-ship.jpg",
    },
  ];

  const allActivities = [
    {
      title: "Mangal Garden",
      location: "Kukdeshwar - Neemuch",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600",
      user: "Shubham Kumar",
      review: "I really like it. This was to be fun on it and it's name based on A2Z shop I really like it",
      rating: 5,
    },
    {
      title: "Shagun Palace",
      location: "Manasa - Neemuch",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
      user: "Ankit ya",
      review: "Very nice stay and good staff manager was very good",
      rating: 5,
      whatsapp: true,
    },
    {
      title: "Dr. Radhakrishnan College",
      location: "Neemuch HO - Neemuch",
      image: "https://images.unsplash.com/photo-1587370560942-ad2a04eabb6d?w=600",
      user: "nikita damami",
      review: "Best institute in neemuch teacher's are very helpful dr rk college is excellence the faculty are experts and very helpful they make learning fun and easy.",
      rating: 5,
      whatsapp: true,
    },
    {
      title: "Octa Codes Technologies",
      location: "Indira Nagar - Neemuch",
      image: "https://images.unsplash.com/photo-1556741533-f6acd647d2fb?w=600",
      user: "Saral Bazar",
      review: "Best it company in neemuch And best computer training provider in neemuch",
      rating: 5,
      whatsapp: true,
    },
    {
      title: "Sonali Garments",
      location: "Neemuch Chawni - Neemuch",
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
      user: "Mukesh Patidar",
      review: "I visited Sonali Garments to buy clothes and accessories. The store had a nice selection of products. I liked the styles and colors available. The checkout queue was short, so I did not wait much.",
      rating: 5,
    },
  ];

  const ratingPlaces = [
    {
      title: "Nethaji Nagar Park",
      image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=600",
      rating: 3.7,
      total: 71,
    },
    {
      title: "Nctps-2 Park",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600",
      rating: 3.9,
      total: 120,
    },
  ];

  const trendingSearch = [
    { title: "Coffee Shops", img: "https://via.placeholder.com/150" },
    { title: "B Ed Colleges", img: "https://via.placeholder.com/150" },
    { title: "Sweet Shops", img: "https://via.placeholder.com/150" },
    { title: "Night Clubs", img: "https://via.placeholder.com/150" },
  ];

  const movies = [
    {
      title: "Coolie The Powerhouse (Hindi Movie)",
      img: "https://images.jdmagicbox.com/movies/centralized_162110222025_07_07_05_27_08_220.jpg?w=1080&q=75",
      lang: "Hindi - 2D",
      rating: "70%",
    },
    {
      title: "War 2 (Hindi Movie)",
      img: "https://images.jdmagicbox.com/movies/centralized_161375742025_06_26_04_03_00_220.jpg?w=1080&q=75",
      lang: "Hindi - 2D",
      rating: "34%",
    },
    {
      title: "Mahavatar Narsimha (Animated Hindi Movie)",
      img: "https://images.jdmagicbox.com/movies/centralized_161571212025_02_05_01_34_14_220.jpg?w=1080&q=75",
      lang: "Hindi - 2D",
      rating: "86%",
    },
  ];

  const services = [
    {
      icon: <BusinessCenterIcon fontSize="large" />,
      title: "B2B",
      desc: "Experience the ultimate B2B portal by Justdial. You can explore countless diverse categories, innumerable top-quality vendors, and an unmatched wholesale experience. You'll find everything you need for B2B requirements on this exclusive platform. Our interactive interface allows you to apply relevant filters, ascertain the best rates, and get instant assistance via chat.",
    },
    {
      icon: <PublicIcon fontSize="large" />,
      title: "All India",
      desc: "Elevate your search for B2B requisites. From lead generation to promoting and selling products/services, Justdial enables enterprises to reach vast audiences all across India. Embracing digital strategies, Justdial India encompasses manufacturers, dealers, suppliers, vendors, wholesalers, and more, offering convenience in the B2B market space and empowering businesses nationwide.",
    },
    {
      icon: <LocalShippingIcon fontSize="large" />,
      title: "Packers and Movers",
      desc: "If you're relocating to another place, or even if you just want to send some belongings elsewhere, find the best deals on the most reliable packers and movers for your location. Get quotes from multiple agencies, read reviews from previous customers, and check ratings before making a selection for a hassle-free experience.",
    },
    {
      icon: <RestaurantIcon fontSize="large" />,
      title: "Order Food Online",
      desc: "You are just three clicks away from placing an order and exploring a wide range of exotic cuisines. Order food online with Justdial and get your favourite food delivered at your doorstep. Search for restaurants, view reviews and ratings, avail discounts and order your food.",
    },
    {
      icon: <WorkIcon fontSize="large" />,
      title: "Jobs",
      desc: "Providing pertinent jobs to job seekers and relevant profiles to employers, this service will help you reach out to employers and vice-versa across industry verticals, experience levels and geographies.",
    },
    {
      icon: <MovieIcon fontSize="large" />,
      title: "Movies",
      desc: "This gives you access to book tickets and keep updated with the latest movies. With the provision of a synopsis, cast, crew and trailer, you can make a better choice in the movie you would like to watch.",
    },
    {
      icon: <SpaIcon fontSize="large" />,
      title: "Spa & Salon",
      desc: "Skip the wait to get pampered at a spa or a salon. In a few clicks, 'Book an Appointment' online through Justdial before your next visit.",
    },
    {
      icon: <BuildIcon fontSize="large" />,
      title: "Repair & Services",
      desc: "Find the 'Best Deal', be it for repairing your air-conditioner, getting your car serviced or cleaning your water purifier and drive your utility problems away.",
    },
  ];

  // Load More Logic
  const [visibleCount, setVisibleCount] = useState(3);
  const loadMore = () => setVisibleCount((prev) => prev + 2);

  // Handle service item clicks
  const handleServiceItemClick = (serviceName) => {
    if (serviceName === "Caterers") {
      navigate("/caterer");
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ mt: 1, px: 3 }}>
        {/* Rotating text */}
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2, fontSize: "30px" }}>
          Search across{" "}
          <Box component="span" sx={{ color: "#0076D7" }}>
            {rotatingItems[index]}
          </Box>
        </Typography>

        {/* Location & Search Box */}
        <Box sx={{ display: "flex", gap: 4, flexWrap: "wrap", mb: 2 }}>
          <Box sx={{ width: 220 }}>
            <LocationSearch />
          </Box>
          <Box sx={{ width: 220 }}>
            <SearchBusiness />
          </Box>
        </Box>

        {/* Slider + Grid */}
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", mb: 4 }}>
          <Box sx={{ flex: 1, minWidth: "300px", maxWidth: "600px", height: "250px", borderRadius: "10px", overflow: "hidden" }}>
            <Slider {...settings}>
              {images.map((src, i) => (
                <div key={i}>
                  <img src={src} alt={`Slide ${i + 1}`} style={{ width: "100%", height: "280px", objectFit: "cover", borderRadius: "10px" }} />
                </div>
              ))}
            </Slider>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" },
              gap: 2,
              height: "250px",
              flex: 1,
              minWidth: "100px",
            }}
          >
            {gridItems.map((item, i) => (
              <Card key={i} sx={{ position: "relative", borderRadius: "10px", overflow: "hidden", backgroundColor: item.bgColor }}>
                <Box sx={{ position: "absolute", zIndex: 2, top: 10, left: 10, color: "white" }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {item.title}
                  </Typography>
                  <Typography variant="body2">{item.subtitle}</Typography>
                </Box>
                <CardMedia component="img" image={item.image} alt={item.title} sx={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8, backgroundColor: item.bgColor }} />
              </Card>
            ))}
          </Box>
        </Box>

        {/* Categories */}
       <Grid
          container
          justifyContent="center"
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)", // 10 items per row
            gap: 2,
          }}
        >
          {categories.map((cat, index) => (
            <Grid key={cat.id || index} textAlign="center">
              {cat.route ? (
                <Link
                  to={cat.route}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Box
                    sx={{
                      cursor: "pointer",
                      "&:hover .card-box": {
                        borderColor: "#90c5efff",
                        boxShadow: 4,
                        transform: "scale(1.05)",
                      },
                      transition: "all 0.3s ease-in-out",
                    }}
                  >
                    {/* Icon Box */}
                    <Card
                      className="card-box"
                      sx={{
                        width: 50,
                        height: 50,
                        mx: "auto",
                        p: 1,
                        borderRadius: 2,
                        boxShadow: 1,
                        border: "2px solid transparent",
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="50"
                        image={cat.img}
                        alt={cat.name}
                        sx={{ objectFit: "contain" }}
                      />
                    </Card>

                    {/* Name below */}
                    <Typography
                      variant="body2"
                      fontWeight="500"
                      fontSize="12px"
                      sx={{ mt: 1 }}
                      noWrap
                    >
                      {cat.name}
                    </Typography>
                  </Box>
                </Link>
              ) : (
                <Box
                  sx={{
                    "&:hover .card-box": {
                      borderColor: "#90c5efff",
                      boxShadow: 4,
                      transform: "scale(1.05)",
                    },
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <Card
                    className="card-box"
                    sx={{
                      width: 50,
                      height: 50,
                      mx: "auto",
                      p: 1,
                      borderRadius: 2,
                      boxShadow: 1,
                      border: "2px solid transparent",
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="50"
                      image={cat.img}
                      alt={cat.name}
                      sx={{ objectFit: "contain" }}
                    />
                  </Card>

                  <Typography
                    variant="body2"
                    fontWeight="500"
                    fontSize="12px"
                    sx={{ mt: 1 }}
                    noWrap
                  >
                    {cat.name}
                  </Typography>
                </Box>
              )}
            </Grid>
          ))}
        </Grid>



        {/* Service Sections */}
        <Container sx={{ py: 4, mb: 4 }}>
          <Grid container spacing={7}>
            <Grid >
              <ServiceSection title="Wedding Requisites" data={WeddingRequisites} onItemClick={handleServiceItemClick} />
            </Grid>
            <Grid >
              <ServiceSection title="Beauty & Spa" data={beautySpa} onItemClick={handleServiceItemClick} />
            </Grid>
            <Grid >
              <ServiceSection title="Repairs & Services" data={repairsServices} onItemClick={handleServiceItemClick} />
            </Grid>
            <Grid>
              <ServiceSection title="Daily Needs" data={dailyNeeds} onItemClick={handleServiceItemClick} />
            </Grid>
          </Grid>
        </Container>

        {/* Bills & Recharge + Travel Bookings */}
        <Box sx={{ border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden", mb: 3 }}>
          <Box sx={{ p: 3, borderBottom: "1px solid #eee" }}>
            <Grid container spacing={2} alignItems="center">
              <Grid >
                <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center" }}>
                  Bills & Recharge{" "}
                  <img src="https://akam.cdn.jdmagicbox.com/images/icontent/newwap/web2022/bharat_billpay_Newlogo.svg" alt="icon" style={{ height: 18, marginLeft: 6 }} />
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Pay your bills & recharge instantly with Justdial
                </Typography>
                <Button size="small" sx={{ textTransform: "none", fontWeight: 500, color: "#1976d2", p: 0 }}>
                  Explore More
                </Button>
              </Grid>
              <Grid >
                <Grid container spacing={2}>
                  {billsRecharge.map((item, i) => (
                    <Grid key={i} textAlign="center">
                      <Box
                        sx={{
                          border: "1px solid #eee",
                          borderRadius: "10px",
                          p: 2,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "100px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                        }}
                      >
                        <img src={item.img} alt={item.name} style={{ width: 60, height: 60, marginBottom: 6 }} />
                        <Typography variant="body2" fontWeight={500}>
                          {item.name}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Box>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid >
                <Typography variant="h6" sx={{ mb: 1 }}>
                  Travel Bookings
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Instant ticket bookings for your best travel experience
                </Typography>
                <Button size="small" sx={{ textTransform: "none", fontWeight: 500, color: "#1976d2", p: 0 }}>
                  Explore More
                </Button>
              </Grid>
              <Grid >
                <Grid container spacing={2}>
                  {travelBookings.map((item, i) => (
                    <Grid key={i}  textAlign="center">
                      <Box
                        sx={{
                          border: "1px solid #eee",
                          borderRadius: "10px",
                          p: 2,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "100px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                        }}
                      >
                        <img src={item.img} alt={item.name} style={{ width: 60, height: 60, marginBottom: 6 }} />
                        <Typography variant="body2" fontWeight={500}>
                          {item.name}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* Trending Searches */}
        <Box sx={{ border: "1px solid #ddd", borderRadius: "10px", p: 3, mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Trending Searches Near You{" "}
            <Button size="small" variant="contained" sx={{ ml: 1, bgcolor: "red", fontSize: "10px", height: "20px", minWidth: "35px" }}>
              NEW
            </Button>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Stay updated with the latest local trends
          </Typography>
          <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 2 }}>
            {trendingSearches.map((item, i) => (
              <Card key={i} sx={{ minWidth: 210, borderRadius: 2, border: "1px solid #ddd", textAlign: "center", flexShrink: 0 }}>
                <CardMedia component="img" height="110" image={item.img} alt={item.title} />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {item.title}
                  </Typography>
                  <Button size="small">Explore &gt;</Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Download App Button */}
        <Button
          variant="outlined"
          startIcon={<SecurityUpdateIcon />}
          sx={{
            position: "fixed",
            top: { xs: "70px", sm: "80px" },
            right: "10px",
            zIndex: 1000,
            bgcolor: "#fff",
            color: "#000",
            borderColor: "#000",
            borderRadius: "20px",
            px: 2,
            py: 1,
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "0 3px 4px rgba(223, 203, 203, 0.2)",
            transition: "transform 0.2s ease, background-color 0.3s ease",
            "&:hover": {
              bgcolor: "#f5f5f5",
              borderColor: "#000",
              transform: "scale(1.05)",
            },
          }}
        >
          Download App
        </Button>
      </Box>

      {/* Latest Movies */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Latest Movies & Review
        </Typography>
        <Grid container spacing={2}>
          {movies.map((movie, index) => (
            <Grid key={index}>
              <Card sx={{ borderRadius: 2 }}>
                <CardMedia component="img" height="220" image={movie.img} />
                <CardContent>
                  <Typography variant="body1" fontWeight="bold">
                    {movie.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {movie.lang}
                  </Typography>
                  <Button variant="contained" size="small" sx={{ mt: 1, bgcolor: parseInt(movie.rating) > 50 ? "green" : "red" }}>
                    👍 {movie.rating}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Explore Top Tourist Places */}
        <Box sx={{ border: "1px solid #ddd", borderRadius: "7px", p: 2, mb: 4, mt: 4 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Explore Top Tourist Places{" "}
            <Button size="small" variant="contained" sx={{ ml: 1, bgcolor: "red", fontSize: "10px", height: "20px", minWidth: "35px" }}>
              NEW
            </Button>
          </Typography>
          <Typography variant="body2" sx={{ color: "gray", mb: 2 }}>
            Discover the most visited destinations
          </Typography>
          <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 2 }}>
            {[
              { title: "Udaipur", img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Udaipur.png?t=1?w=256&q=75" },
              { title: "Ujjain", img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Ujjain.png?t=1?w=256&q=75" },
              { title: "Ahmedabad", img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Ahmedabad.png?t=1?w=256&q=75" },
              { title: "Jaipur", img: "https://akam.cdn.jdmagicbox.com/images/icontent/newwap/Explorecities_Jaipur.png?t=1?w=256&q=75" },
            ].map((place, i) => (
              <Card key={i} sx={{ minWidth: 270, borderRadius: 2, border: "1px solid #ddd", textAlign: "center", flexShrink: 0 }}>
                <CardMedia component="img" height="100" image={place.img} alt={place.title} />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {place.title}
                  </Typography>
                  <Button size="small">Explore &gt;</Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Popular Searches */}
        <Box sx={{ border: "1px solid #ddd", borderRadius: "10px", p: 2, mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Popular Searches{" "}
            <Button size="small" variant="contained" sx={{ ml: 1, bgcolor: "red", fontSize: "10px", height: "20px", minWidth: "35px" }}>
              NEW
            </Button>
          </Typography>
          <Typography variant="body2" sx={{ color: "gray", mb: 2 }}>
            Most searched services around you
          </Typography>
          <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 2 }}>
            {[
              {
                title: "Solar Panel Dealers",
                img: "https://content.jdmagicbox.com/comp/def_content/ncat_id/10444071.jpg?fit=around%7C350:350&crop=350:350;*,*",
                action: "Enquire Now",
              },
              {
                title: "Car Rental",
                img: "https://content.jdmagicbox.com/comp/def_content/ncat_id/10076456.jpg?fit=around%7C350:350&crop=350:350;*,*",
                action: "Explore",
              },
              {
                title: "Beauty Parlours",
                img: "https://content.jdmagicbox.com/comp/def_content/ncat_id/10042247.jpg?fit=around%7C350:350&crop=350:350;*,*",
                action: "Explore",
              },
              {
                title: "Dentists",
                img: "https://content.jdmagicbox.com/comp/def_content/ncat_id/10156331.jpg?fit=around%7C350:350&crop=350:350;*,*",
                action: "Explore",
              },
              {
                title: "General Physician Doctors",
                img: "https://content.jdmagicbox.com/comp/def_content/ncat_id/10892680.jpg?fit=around%7C350:350&crop=350:350;*,*",
                action: "Explore",
              },
            ].map((item, i) => (
              <Card key={i} sx={{ minWidth: 210, borderRadius: 2, border: "1px solid #ddd", textAlign: "center", flexShrink: 0 }}>
                <CardMedia component="img" height="120" image={item.img} alt={item.title} />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {item.title}
                  </Typography>
                  <Button size="small">{item.action} &gt;</Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>

      <RecentActivitySection />
      <FloatingIcon />
      <Footer />
    </>
  );
}
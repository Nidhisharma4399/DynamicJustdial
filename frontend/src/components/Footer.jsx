import { Box, IconButton, Typography } from '@mui/material'
import React from 'react'


export default function Footer() {
  return (
    <>
      {/* Footer Services Section */}
      <Box sx={{ mt: 6, py: 4, backgroundColor: '#F0F2F5' }}>

        {/* Additional Footer Categories */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Popular Categories
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Body Massage Centers | Cinema Halls | Schools | Beauty Spas | Dermatologists | Hospitals | Malls | Gyms | Beauty Parlours | Estate Agents | Banquet Halls | ENT Doctors | Book Shops | Bike On Rent | Sexologist Doctors | Neurologists | Gynaecologist & Obstetrician Doctors | Train Ticket Booking Agents | Travel Agents | Paying Guest Accommodations | General Physician Doctors | Dentists | Orthopaedic Doctors | Chemists | Motor Training Schools | Gastroenterologists | Car Rental | Salons | Courier Services | Dance Classes | Pathology Labs | Taxi Services | Cake Shops | AC Repair & Services | Mobile Phone Dealers | Pet Shops | Dmart | Packers And Movers | Psychiatrists | Dharamshalas | Urologist Doctors | Bakeries | Bicycle Dealers | Coffee Shops | Paediatricians | Sonography Centres | Yoga Classes | Hostels | Cardiologists | Electrical Shops | Skin Care Clinics | Diagnostic Centres | Homeopathic Doctors | Physiotherapists | Photo Studios | Plumbers | Music Classes | Electricians | Sports Goods Dealers | Shoe Dealers | Hair Stylists | Gift Shops | Ophthalmologists | Car Repair & Services | Ayurvedic Doctors | Eye Clinics | Restaurants | Carpenters | Jewellery Showrooms | Cooks On Hire | Stationery Shops | Nephrologists | Caterers | Interior Designers | Rehabilitation Center | Grocery Stores | Banks | ATM | 5 Star Hotels | Hotels | Resorts | Plastic Surgeons | Smart Watch Dealers | Drug De Addiction Centres | Chinese Restaurants
          </Typography>
          <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>
            Trending Searches
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Real Estate Agents | Book Shops | Aadhaar Card Agents | Yoga Classes | Estate Agents For Land | Prmjay Scheme Hospitals | Tutorials For IIT JEE | Mobile Phone Repair & Services-MI | Wrist Watch Dealers | Education Consultants | Battery Operated Scooter Dealers–OLA | Entertainment Centres | DTH TV Providers–Sun Direct | AC Repair & Services–Blue Star | Simcard Dealers–Jio | MPSC Tutorials | Shoe Dealers–Nike | Tirupati Ticketing Services | Bitcoin Services | Lawyers For District Court | Ayushman Bharat Yojana | Lawyers For Supreme Court | Taxi Services For Inter City | BPSC Tutorials | Courier Services For Canada | BEST Enquiry | Courier Services For Dubai | Demat Account Services | Automobile Part Dealers | Mutual Fund Agents | Courier Services For Surat | Tutorials For MHT CET
          </Typography>
          <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>
            Deals and Offers
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Kotak Mahindra Banks | INOX Cinemas | Canara Banks | Ratnakar Banks | PVR Cinemas | ICICI Banks | HDFC Banks | AU Small Finance Bank | Axis Banks | IDFC First Banks | Sony | Yes Banks | Crama | Dell Stores | Beverly Hills Polo Club | Jayalukkas Jewellery | Flying Machine | Anytime Fitness | Toni&Guy Salons | Barbeque Nation | McDonalds | Sweet Truth Cakes | ALDO Stores | Helios | Max Stores | Wrangler | Levi's | Apple Store | Oppo Exclusive Showroom | Federal Banks | DBS Banks
          </Typography>
          <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>
            Explore JD Collections
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Travel & Tourism | Beauty & Fashion | Health & Fitness | Food & Beverage | Finance | On Demand Services | Home & Living | Education & Career | Recreation | JD Business Guide
          </Typography>
          <Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>
            Popular Cities
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Bangalore | Mumbai | Chennai | Delhi | Hyderabad | Pune | Ahmedabad | Lucknow | Patna | Jaipur | Indore | Kochi | Kolkata | Coimbatore | Nagpur | Ludhiana | Agra | Bhubaneshwar | Bhopal | Guwahati | Surat | Madurai | Visakhapatnam | Sonepat | Vadodara | Meerut | Varanasi | Noida | Chandigarh | Vijayawada | Durgapur | Srinagar | Nashik | Panipat | Jammu | Jodhpur | Udaipur | Thane | Amritsar | Jabalpur
          </Typography>
        </Box>

        {/* Bottom Text */}
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary' }}>
          Some of the other services that can be of assistance to you for leisure, health and home convenience are – Pest Control, Skin Care Clinics, Painters, Laundry Services, Interior Designers, Mobile Phone Repair, Vaccination Centres, Internet Service Providers, etc. With an endless number of things under the sun, you can be sure this will be your ‘One Stop Shop’ to find everything and more.
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary', mt: 5 }}>
          © 2023 Justdial. All rights reserved.
        </Typography>
      </Box>
    </Box>
    </>
  )
}

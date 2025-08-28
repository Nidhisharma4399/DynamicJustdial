import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import HandshakeIcon from '@mui/icons-material/Handshake';
import PublicIcon from '@mui/icons-material/Public';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import WorkIcon from '@mui/icons-material/Work';
import MovieIcon from '@mui/icons-material/Movie';
import SpaIcon from '@mui/icons-material/Spa';
import BuildIcon from '@mui/icons-material/Build';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

const services = [
  { icon: <HandshakeIcon />, label: 'B2B' },
  { icon: <PublicIcon />, label: 'All India' },
  { icon: <LocalShippingIcon />, label: 'Packers and Movers' },
  { icon: <RestaurantIcon />, label: 'Order Food Online' },
  { icon: <WorkIcon />, label: 'Jobs' },
  { icon: <MovieIcon />, label: 'Movies' },
  { icon: <SpaIcon />, label: 'Spa & Salon' },
  { icon: <BuildIcon />, label: 'Repair & Services' },
  { icon: <MedicalServicesIcon />, label: 'Doctor Appointment' },
];

export default function CategoryGrid() {
  return (
    <>
    <Grid container spacing={2} sx={{ px: 2, pb: 4 }}>
      {services.map((item, index) => (
        <Grid key={index} item xs={4} sx={{ sm: 2.4 }}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <div style={{ fontSize: 30 }}>{item.icon}</div>
            <Typography variant="body2">{item.label}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
    </>
  );
}
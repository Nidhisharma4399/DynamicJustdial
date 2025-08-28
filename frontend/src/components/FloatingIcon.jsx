import { Box, Fab, IconButton, Typography } from '@mui/material'
import React from 'react'
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';


export default function FloatingIcon() {
  return (
    <>
     {/* Social Media and App Store Links */}
        <Box sx={{ mt: 4, borderTop: 1, borderColor: 'divider', pt: 3, pb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Box>
            <Typography variant="body2" sx={{ mr: 2, marginLeft: 3, fontWeight: 'bold' }}>
              Follow us on : 
                <IconButton color="primary"><FacebookIcon /></IconButton>
                <IconButton color="error"><YouTubeIcon /></IconButton>
                <IconButton color="error"><InstagramIcon /></IconButton>
                <IconButton color="primary"><LinkedInIcon /></IconButton>
                <IconButton><TwitterIcon /></IconButton>
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" height="40" />
            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" height="40" />
          </Box>
        </Box>
    {/* Floating Action Buttons */}
      <Box sx={{ position: 'fixed', right: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 1000 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Fab
            color="error"
            aria-label="advertise"
            sx={{ 
              m: 0.5, 
              borderRadius: '8px 0 0 8px',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              height: 120,
              width: 34
            }}
          >
            Advertise
          </Fab>
          <Fab
            color="primary"
            aria-label="free listing"
            sx={{ 
              m: 0.5, 
              borderRadius: '8px 0 0 8px',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              height: 120,
              width: 34
            }}
          >
            Free Listing
          </Fab>
        </Box>
      </Box>
    </>
  )
}

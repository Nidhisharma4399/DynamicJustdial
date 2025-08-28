import React, { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  Badge
} from "@mui/material";
import {
  AccountCircle,
  BarChart,
  Notifications,
  Translate,
  ArrowDropDown
} from "@mui/icons-material";
import LoginPage from "./LoginPage";

export default function Header() {
  const [langAnchor, setLangAnchor] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleLangOpen = (event) => setLangAnchor(event.currentTarget);
  const handleLangClose = () => setLangAnchor(null);
  const handleLoginOpen = () => setLoginOpen(true);
  const handleLoginClose = () => setLoginOpen(false);

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{ 
          backgroundColor: "#fff", 
          color: "#000", 
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          zIndex: 1300
        }}
      >
        <Toolbar sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Logo */}
          <Typography variant="h6" sx={{ display: "flex", alignItems: "center" }}>
            <img 
              src="https://akam.cdn.jdmagicbox.com/images/icontent/jdrwd/jdlogosvg.svg" 
              alt="Just Dial Logo" 
              style={{ height: 36 }} 
            />
          </Typography>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Language Dropdown */}
          <Button
            onClick={handleLangOpen}
            endIcon={<ArrowDropDown />}
            startIcon={<Translate />}
            sx={{ textTransform: "none", color: "primary.main" }}
          >
            En
          </Button>
          <Menu 
            anchorEl={langAnchor} 
            open={Boolean(langAnchor)} 
            onClose={handleLangClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem onClick={handleLangClose}>Hindi - H</MenuItem>
            <MenuItem onClick={handleLangClose}>English - E</MenuItem>
            <MenuItem onClick={handleLangClose}>ગુજરાતી - GU</MenuItem>
            <MenuItem onClick={handleLangClose}>ಕರ್ನಾಟಕ - KN</MenuItem>
            <MenuItem onClick={handleLangClose}>தமிழ் - TM</MenuItem>
          </Menu>

          {/* Right Links */}
          <Button sx={{ textTransform: "none", color: "#000" }}>
            Investor Relations
          </Button>
          <Button 
            startIcon={<BarChart />} 
            sx={{ textTransform: "none", color: "#000" }}
          >
            Free Listing
          </Button>

          <IconButton>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* Login/Sign-up Button */}
          <Button 
            variant="contained" 
            startIcon={<AccountCircle />}
            onClick={handleLoginOpen}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 2
            }}
          >
            Login / Sign-up
          </Button>
        </Toolbar>
      </AppBar>
      
      {/* Login Modal */}
      {loginOpen && <LoginPage onClose={handleLoginClose} />}
      
      {/* Add padding to prevent content from being hidden behind fixed header */}
      <Box sx={{ height: { xs: 56, sm: 64 } }} />
    </>
  );
}
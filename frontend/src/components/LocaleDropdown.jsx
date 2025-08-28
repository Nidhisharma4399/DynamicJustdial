import React, { useState, useEffect } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { ArrowDropDown, Translate } from "@mui/icons-material";
import axios from "axios";

const LanguageDropdown = () => {
  const [langAnchor, setLangAnchor] = useState(null);
  const [locales, setLocales] = useState([]);
  const [selectedLang, setSelectedLang] = useState("En");

  // Fetch locales from Strapi
  useEffect(() => {
    const fetchLocales = async () => {
      try {
        const res = await axios.get("http://localhost:1337/api/i18n/locales");
        setLocales(res.data);
      } catch (err) {
        console.error("Error fetching locales:", err);
      }
    };
    fetchLocales();
  }, []);

  const handleLangOpen = (event) => {
    setLangAnchor(event.currentTarget);
  };

  const handleLangClose = () => {
    setLangAnchor(null);
  };

  const handleLangSelect = (locale) => {
    setSelectedLang(locale.name); // set selected language
    handleLangClose();
  };

  return (
    <>
      {/* Language Dropdown */}
      <Button
        onClick={handleLangOpen}
        endIcon={<ArrowDropDown />}
        startIcon={<Translate />}
        sx={{ textTransform: "none", color: "primary.main" }}
      >
        {selectedLang}
      </Button>

      <Menu
        anchorEl={langAnchor}
        open={Boolean(langAnchor)}
        onClose={handleLangClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        {locales.map((locale) => (
          <MenuItem
            key={locale.code}
            onClick={() => handleLangSelect(locale)}
          >
            {locale.name} ({locale.code})
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageDropdown;

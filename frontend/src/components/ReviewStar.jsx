import React, { useState } from "react";
import { Box, Typography, Rating, IconButton } from "@mui/material";
import { StarBorder, Star } from "@mui/icons-material";

const HoverRating = () => {
  const [value, setValue] = useState(0);

  return (
    
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        borderRadius: "10px",
        border: "1px solid #eee",
        maxWidth: 400,
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: "bold" }}>
        Click to Rate
      </Typography>
      <Rating
        name="customized-rating"
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        icon={
          <IconButton
            sx={{
              bgcolor: "primary",
              borderRadius: "8px",
              "&:hover": { bgcolor: "" },
              width: 40,
              height: 40,
            }}
          >
            <Star sx={{ color: "orange" }} />
          </IconButton>
        }
        emptyIcon={
          <IconButton
            sx={{
              bgcolor: "White",
              borderRadius: "8px",
              "&:hover": { bgcolor: "Orange" },
              width: 40,
              height: 40,
            }}
          >
            <StarBorder sx={{ color: "blue" }} />
          </IconButton>
        }
      />
      
    </Box>
  );
};

export default HoverRating;

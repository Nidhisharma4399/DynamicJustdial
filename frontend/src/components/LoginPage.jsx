import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Divider,
  Link,
  IconButton,
  Dialog
} from "@mui/material";
import { Close } from "@mui/icons-material";
import GoogleIcon from "@mui/icons-material/Google";
import { useNavigate } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";

// ✅ Configure toastr globally for this component
toastr.options = {
  positionClass: "toast-bottom-center",
  closeButton: true,
  progressBar: true,
  timeOut: 3000
};

const LoginPage = ({ onClose }) => {
  const [mobile, setMobile] = useState("");
  const [agree, setAgree] = useState(true);
  const navigate = useNavigate();

  const handleOtpLogin = () => {
    if (!mobile || !agree) {
      toastr.warning("Please enter mobile number and agree to T&C");
      return;
    }
    toastr.success(`OTP has been sent to ${mobile}`);
  };

  const handleGoogleLogin = () => {
    toastr.info("Google login clicked!");
  };

  const handleSkip = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/");
    }
    toastr.success("Skipped login!");
  };

  return (
    <Dialog
      open={true}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        style: {
          borderRadius: 16,
          overflow: 'visible'
        }
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            zIndex: 1,
            backgroundColor: 'rgba(0,0,0,0.1)',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.2)',
            }
          }}
        >
          <Close />
        </IconButton>
        
        <Card
          sx={{
            width: "100%",
            borderRadius: 3,
            boxShadow: 6,
            border: 'none'
          }}
        >
          <CardContent sx={{ p: 3 }}>
            {/* Logo */}
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
              <img
                src="https://akam.cdn.jdmagicbox.com/images/icontent/jdrwd/jdlogosvg.svg"
                alt="Just Dial Logo"
                style={{ height: 36 }}
              />
            </Box>

            {/* Welcome Text */}
            <Typography
              align="center"
              sx={{ mt: 1, fontWeight: 800, fontSize: 17 }}
              color="text.primary"
            >
              Welcome
            </Typography>
            <Typography
              align="center"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3, fontWeight: 600 }}
            >
              Login for a seamless experience
            </Typography>

            {/* Mobile Input */}
            <TextField
            fullWidth
            label="Enter Mobile Number"
            variant="outlined"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder=" Enter Mobile Number"
            InputProps={{
                startAdornment: <Typography sx={{ mr: 1 }}>+91</Typography>,
            }}
            sx={{ mb: 1 }}
            />
            <Typography sx={{ fontSize: "12px" }}>* Indicates mandatory fields</Typography>

            {/* Terms Checkbox */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  I Agree to{" "}
                  <Link href="#" underline="hover">
                    Terms and Conditions
                  </Link>{" "}
                  &{" "}
                  <Link href="#" underline="hover">
                    Privacy Policy
                  </Link>
                </Typography>
              }
              sx={{ mt: 1, mb: 1}}
            />

            {/* OTP Button */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                bgcolor: "#1976d2",
                "&:hover": { bgcolor: "#0d47a1" },
                borderRadius: 2,
                py: 1.5
              }}
              onClick={handleOtpLogin}
            >
              Login with OTP
            </Button>

            {/* Divider */}
            <Divider sx={{ my: 3 , color:"text.secondary" , fontFamily:"roboto" }}>Or Login Using</Divider>

            {/* Google Login */}
            <Button
              fullWidth
              variant="outlined"
              sx={{
                textTransform: "none",
                borderRadius: 2,
                fontWeight: 700,
                py: 1.5,
                borderColor: '#ddd',
                color: 'text.primary',
                '&:hover': {
                  borderColor: '#ccc',
                  backgroundColor: 'rgba(0,0,0,0.04)'
                }
              }}
              onClick={handleGoogleLogin}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png"
                alt="Google logo"
                style={{ width: 20, height: 20, marginRight: 8 }}
              />
              Continue with Google
            </Button>

            {/* Skip */}
            <Typography
              variant="body2"
              align="center"
              sx={{ 
                mt: 3, 
                cursor: "pointer", 
                color: "text.secondary",
                '&:hover': {
                  color: "primary.main"
                }
              }}
              onClick={handleSkip}
            >
              Skip for now
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Dialog>
  );
};

export default LoginPage;
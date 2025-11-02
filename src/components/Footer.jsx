import React from "react";
import {
    Box,
    Typography,
    Grid,
    IconButton,
    TextField,
    Button,
} from "@mui/material";
import {
    Facebook,
    Twitter,
    Instagram,
    LinkedIn,
    LocationOn,
    Phone,
    Email,
} from "@mui/icons-material";
import pattern from "../assets/Group-163.png";
const Footer = () => {
    return (
        <Box
            sx={{
                position: "relative",
                backgroundColor: "#0D1B2A",
                color: "#fff",
                py: 3,
                px: { xs: 3, md: 10 },
                overflow: "hidden",
            }}
        >
            {/* Decorative shape on right side */}
            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: { xs: "120px", md: "250px" },
                    height: "100%",
                    backgroundImage: `url(${pattern})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "contain",
                    backgroundPosition: "right center",
                    opacity: 0.3, // soft look
                    zIndex: 1,
                }}
            />

            {/* Footer Content */}
            <Grid
                container
                spacing={6}
                sx={{
                    position: "relative",
                    zIndex: 2,
                    maxWidth: 1200,
                    mx: "auto",
                }}
            >
                {/* Left Section - Logo and About */}
                <Grid size={{ xs: 12, md: 4 }} >
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            mb: 2,
                            color: "#3FB8AF",
                            letterSpacing: 1,
                        }}
                    >
                        CarePlus
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#ddd", mb: 3 }}>
                        We provide professional and compassionate home nursing and health
                        care services. Your well-being is our priority — always.
                    </Typography>

                    <Box>
                        {[Facebook, Twitter, Instagram, LinkedIn].map((Icon, i) => (
                            <IconButton
                                key={i}
                                sx={{
                                    color: "#fff",
                                    mr: 1,
                                    "&:hover": {
                                        color: "#3FB8AF",
                                        transform: "scale(1.2)",
                                    },
                                    transition: "0.3s",
                                }}
                            >
                                <Icon />
                            </IconButton>
                        ))}
                    </Box>
                </Grid>

                {/* Middle Section - Quick Links */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: "#fff",
                            mb: 2,
                            borderBottom: "2px solid #3FB8AF",
                            display: "inline-block",
                            pb: 0.5,
                        }}
                    >
                        Quick Links
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.2,
                            mt: 1,
                        }}
                    >
                        {["Home", "About Us", "Services", "Our Team", "Contact"].map(
                            (link, index) => (
                                <Typography
                                    key={index}
                                    sx={{
                                        color: "#ccc",
                                        fontSize: "15px",
                                        cursor: "pointer",
                                        "&:hover": {
                                            color: "#3FB8AF",
                                            pl: 1,
                                            transition: "0.3s",
                                        },
                                    }}
                                >
                                    {link}
                                </Typography>
                            )
                        )}
                    </Box>
                </Grid>

                {/* Right Section - Newsletter / Contact */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: "#fff",
                            mb: 2,
                            borderBottom: "2px solid #3FB8AF",
                            display: "inline-block",
                            pb: 0.5,
                        }}
                    >
                        Stay Connected
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#ccc", mb: 2 }}>
                        Subscribe to get health tips and updates.
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                        <TextField
                            placeholder="Enter your email"
                            size="small"
                            variant="outlined"
                            sx={{
                                backgroundColor: "#fff",
                                borderRadius: "6px",
                                input: { color: "#333" },
                                flex: 1,
                            }}
                        />
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: "#3FB8AF",
                                "&:hover": { backgroundColor: "#34a59e" },
                                fontWeight: 600,
                            }}
                        >
                            Subscribe
                        </Button>
                    </Box>

                    <Box sx={{ color: "#ddd" }}>
                        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                            <LocationOn sx={{ color: "#3FB8AF", mr: 1 }} />
                            <Typography variant="body2">
                                123 Care Street, New Delhi, India
                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                            <Phone sx={{ color: "#3FB8AF", mr: 1 }} />
                            <Typography variant="body2">+91 98765 43210</Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Email sx={{ color: "#3FB8AF", mr: 1 }} />
                            <Typography variant="body2">support@careplus.com</Typography>
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            {/* Bottom Bar */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 2,
                    mt: 8,
                    pt: 3,
                    borderTop: "1px solid rgba(255,255,255,0.2)",
                    textAlign: "center",
                    color: "#ccc",
                }}
            >
                <Typography variant="body2">
                    © {new Date().getFullYear()} CarePlus. All Rights Reserved.
                </Typography>
            </Box>
        </Box>
    );
};

export default Footer;

import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = (open) => () => setDrawerOpen(open);

    const menuItems = [
        { label: "Home", path: "/" },
        { label: "About Us", path: "/about" },
        { label: "Services", path: "/services" },
        { label: "Contact Us", path: "/contact" },
        { label: "Pages", path: "/pages" },
    ];

    return (
        <>
            {/* 🔹 Responsive Top bar */}
            <Box
                sx={{
                    backgroundColor: "#3FB8AF",
                    color: "#fff",
                    py: 0.5,
                    px: { xs: 2, sm: 4, md: 8, lg: 12 },
                    fontSize: { xs: 12, sm: 13, md: 14 },
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    flexDirection: { xs: "column", sm: "row" },
                    textAlign: { xs: "center", sm: "left" },
                    gap: { xs: 0.5, sm: 0 },
                }}
            >
                {/* Contact info */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: { xs: 0.5, sm: 3 },
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <LocalPhoneIcon sx={{ fontSize: 16 }} /> +1 (555) 987-6543
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <EmailIcon sx={{ fontSize: 16 }} /> info@yourdomain.com
                    </Box>
                </Box>

                {/* Social icons */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: { xs: 0.5, sm: 0 } }}>
                    <IconButton color="inherit" size="small">
                        <FacebookIcon fontSize="small" />
                    </IconButton>
                    <IconButton color="inherit" size="small">
                        <TwitterIcon fontSize="small" />
                    </IconButton>
                    <IconButton color="inherit" size="small">
                        <WhatsAppIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>

            {/* 🔹 Main Navbar */}
            <AppBar
                position="sticky"
                sx={{
                    backgroundColor: "#ffffff",
                    color: "#333",
                    boxShadow: "0px 1px 5px rgba(0,0,0,0.1)",
                }}
            >
                <Toolbar sx={{ justifyContent: "space-between", maxWidth: 1200, mx: "auto", width: "100%" }}>
                    <Typography variant="h5" sx={{ color: "#3FB8AF", fontWeight: "bold" }}>
                        Ivycare
                    </Typography>

                    {/* Desktop Menu */}
                    <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
                        {menuItems.map((item) => (
                            <Button
                                key={item.label}
                                component={Link}
                                to={item.path}
                                sx={{ color: "#333", textTransform: "none" }}
                            >
                                {item.label}
                            </Button>
                        ))}
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: "#ECA3C3",
                                "&:hover": { backgroundColor: "#E68BB2" },
                                borderRadius: "25px",
                                textTransform: "none",
                            }}
                        >
                            Make An Appointment
                        </Button>
                    </Box>

                    {/* Mobile Menu Button */}
                    <IconButton
                        sx={{ display: { xs: "block", md: "none" } }}
                        color="inherit"
                        onClick={toggleDrawer(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* 🔹 Mobile Drawer */}
            <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 250, p: 2 }}>
                    <Typography variant="h6" sx={{ color: "#3FB8AF", mb: 2 }}>
                        Ivycare
                    </Typography>
                    <List>
                        {menuItems.map((item) => (
                            <ListItem
                                button
                                key={item.label}
                                component={Link}
                                to={item.path}
                                onClick={toggleDrawer(false)}
                            >
                                <ListItemText primary={item.label} />
                            </ListItem>
                        ))}
                    </List>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{
                            mt: 2,
                            backgroundColor: "#ECA3C3",
                            "&:hover": { backgroundColor: "#E68BB2" },
                            borderRadius: "25px",
                        }}
                    >
                        Make An Appointment
                    </Button>
                </Box>
            </Drawer>
        </>
    );
};

export default Navbar;

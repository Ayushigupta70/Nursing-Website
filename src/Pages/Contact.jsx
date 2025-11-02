import React from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    IconButton,
    Paper,
} from "@mui/material";
import {
    LocationOn,
    Email,
    Phone,
    AccessTime,
    Facebook,
    Twitter,
    Instagram,
    YouTube,
} from "@mui/icons-material";
import image from "../assets/services-1.jpg";
const Contact = () => {
    return (
        <>
            <Box
                sx={{
                    position: "relative",
                    backgroundImage: `url(${image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    color: "#fff",
                    maxWidth: "100%",
                    height: "80vh",
                    px: { xs: 2, sm: 3, md: 5 },

                    overflow: "hidden",
                    textAlign: "center",
                    justifyContent: "center",


                }}
            >
                {/* Overlay */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "rgba(0, 0, 0, 0.8)", // 👈 adjustable overlay darkness
                        zIndex: 1,
                    }}
                />

                {/* Text Content */}
                <Box
                    sx={{
                        position: "relative", // 👈 ensure text stays above overlay
                        zIndex: 2,
                        maxWidth: 900,
                        p: 4,
                        borderRadius: 2,

                    }}
                >
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                        Contact us
                    </Typography>
                    <Typography variant="h6" sx={{ maxWidth: 600, mt: 2 }}>
                        We’re Family, Not Just Care
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    backgroundColor: "#f9fafb",
                    py: 8,
                    px: { xs: 2, md: 6 },
                    minHeight: "100vh",

                }}
            >

                <Grid
                    container
                    spacing={4}
                    sx={{ maxWidth: 1200, mx: "auto" }}
                    alignItems="flex-start"
                >
                    {/* LEFT SIDE */}
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                color: "#E91E63",
                                fontWeight: 600,
                                textTransform: "uppercase",
                                mb: 1,
                            }}
                        >
                            Get in Touch
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: "#000",
                            }}
                        >
                            We'd love to hear from you
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{
                                color: "text.secondary",
                                mb: 4,
                                maxWidth: 450,
                            }}
                        >
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                        </Typography>

                        {/* Contact Info */}
                        <Grid container spacing={2} mb={4}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Paper
                                    sx={{
                                        p: 2,
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                        borderRadius: 2,
                                        boxShadow: "none",
                                        backgroundColor: "#E0F7F5",
                                    }}
                                >
                                    <LocationOn sx={{ color: "#3FB8AF", fontSize: 28 }} />
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Head Office
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Tower 789 Oak St, Smalltown, TX 23456
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Paper
                                    sx={{
                                        p: 2,
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                        borderRadius: 2,
                                        boxShadow: "none",
                                        backgroundColor: "#E0F7F5",
                                    }}
                                >
                                    <Email sx={{ color: "#3FB8AF", fontSize: 28 }} />
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Email Support
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            support@yourdomain.tld
                                            <br />
                                            hello@yourdomain.tld
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Paper
                                    sx={{
                                        p: 2,
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                        borderRadius: 2,
                                        boxShadow: "none",
                                        backgroundColor: "#E0F7F5",
                                    }}
                                >
                                    <Phone sx={{ color: "#3FB8AF", fontSize: 28 }} />
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Call us
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Phone: +6221.2002.2012
                                            <br />
                                            Fax: +6221.2002.2013
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Paper
                                    sx={{
                                        p: 2,
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                        borderRadius: 2,
                                        boxShadow: "none",
                                        backgroundColor: "#E0F7F5",
                                    }}
                                >
                                    <AccessTime sx={{ color: "#3FB8AF", fontSize: 28 }} />
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Office Hour
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Mon - Fri: 09.00 - 17.00
                                            <br />
                                            Sat - Sun: Close
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        </Grid>

                        {/* Social Icons */}
                        <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                                Follow our social network
                            </Typography>
                            <Box>
                                {[Facebook, Twitter, Instagram, YouTube].map((Icon, i) => (
                                    <IconButton
                                        key={i}
                                        sx={{
                                            color: "#3FB8AF",
                                            backgroundColor: "#E0F7F5",
                                            mr: 1,
                                            "&:hover": {
                                                backgroundColor: "#3FB8AF",
                                                color: "#fff",
                                            },
                                        }}
                                    >
                                        <Icon />
                                    </IconButton>
                                ))}
                            </Box>
                        </Box>
                    </Grid>

                    {/* RIGHT SIDE - CONTACT FORM */}
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Paper
                            sx={{
                                p: 4,
                                borderRadius: 3,
                                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                                backgroundColor: "#fff",
                            }}
                        >
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                                Send us a message
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ color: "text.secondary", mb: 4 }}
                            >
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                                tellus, luctus nec ullamcorper mattis.
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField fullWidth label="Your Name" variant="outlined" />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField fullWidth label="Phone" variant="outlined" />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField fullWidth label="Email Address" variant="outlined" />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }} >
                                    <TextField fullWidth label="Subject" variant="outlined" />
                                </Grid>
                                <Grid size={{ xs: 12 }} >
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={4}
                                        label="Message"
                                        variant="outlined"
                                    />
                                </Grid>
                            </Grid>

                            <Button
                                variant="contained"
                                fullWidth
                                sx={{
                                    mt: 3,
                                    py: 1.5,
                                    borderRadius: "30px",
                                    fontWeight: 600,
                                    backgroundColor: "#E91E63",
                                    "&:hover": {
                                        backgroundColor: "#C2185B",
                                    },
                                }}
                            >
                                Send Message
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
            <Box
                sx={{
                    position: "relative",
                    height: { xs: "300px", md: "450px" },
                    overflow: "hidden",
                }}
            >
                <iframe
                    title="Google Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.064925037047!2d-122.41941568468218!3d37.7749297797595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b68bff3%3A0x5a2b25ef02b5d742!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1701234567890!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </Box>
        </>
    );
};

export default Contact;

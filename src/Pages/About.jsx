import React from "react";
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import image1 from "../assets/get-started-1.jpg"
import AboutSection from "../components/AboutCare";
import StatsBar from "../components/StatsBar.jsx";
import EasyStepsSection from "../components/EasyStepsSection";
import OurCapabilities from "../components/OurCap";
import MeetOurTeam from "../components/MeetOurTeam";
import pattern from "../assets/Group-163.png";
import image3 from "../assets/image3.jpg";
import { color } from "framer-motion";
const AboutUs = () => {
    return (
        <Box sx={{ fontFamily: "Poppins, sans-serif" }}>
            <Box
                sx={{
                    background: `url(${image3})`,
                    position: "relative",
                    width: '100%',
                    height: "75vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: "center",
                    color: "#fff",
                    overflow: "hidden",
                    // px: 4,
                }}
            >
                {/* Pattern Image on Left */}
                <Box
                    sx={{
                        position: "absolute",
                        background: "rgba(0, 0, 0, 0.5)",
                        width: '100%',
                        height: '75vh',
                        zIndex: 1,
                    }}
                >
                    <img src={pattern} />
                </Box>

                <Box sx={{
                    zIndex: 2,
                    position: 'relative',
                    textAlign: 'center',
                }}
                >
                    <Typography variant="h3" fontWeight="bold">
                        About Us
                    </Typography>
                    <Typography variant="body1" sx={{ py: 2 }}>
                        Experience the finest options of senior care living with us.
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: "#ECA3C3",
                            color: "#fff",
                            "&:hover": { backgroundColor: "#e68bb2" },
                            borderRadius: "25px",
                            px: 3,
                        }}
                    >
                        Learn More
                    </Button>

                </Box>
            </Box>

            <Box>
                <AboutSection />
            </Box>
            <Box>
                <StatsBar />
            </Box>
            {/* Our Value Section */}
            <Box
                sx={{
                    backgroundImage: `url(${image1})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    color: "#fff",
                    py: { xs: 8, md: 10 },
                    px: 3,
                }}
            >
                <Box
                    sx={{
                        maxWidth: 500,
                        bgcolor: "rgba(0, 0, 0, 0.5)",
                        p: { xs: 3, sm: 4, md: 5 },
                        borderRadius: 3,
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{ color: "#ECA3C3", textTransform: "uppercase", mb: 1 }}
                    >
                        Our Value
                    </Typography>
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 4, maxWidth: 600 }}
                    >
                        Better living starts with Private Nursing
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{ display: "flex", alignItems: "center", gap: 1 }}
                            >
                                <CheckCircleIcon sx={{ color: "#ECA3C3" }} />
                                Our Vision
                            </Typography>
                            <Typography sx={{ ml: 4, mt: 1 }}>
                                To deliver compassionate and personalized nursing care that
                                improves the quality of life for our patients.
                            </Typography>
                        </Box>

                        <Box>
                            <Typography
                                variant="h6"
                                sx={{ display: "flex", alignItems: "center", gap: 1 }}
                            >
                                <CheckCircleIcon sx={{ color: "#ECA3C3" }} />
                                Our Mission
                            </Typography>
                            <Typography sx={{ ml: 4, mt: 1 }}>
                                We strive to make every patient feel cared for, respected, and
                                valued through exceptional home healthcare services.
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Services Section */}
            <Box sx={{ textAlign: "center", py: { xs: 6, md: 10 }, px: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                    We believe the heart of healthcare< br /> is service to over
                </Typography>
                <Typography variant="body1" sx={{ color: "gray", mb: 5, maxWidth: 600, mx: "auto" }}>
                    Our team is dedicated to providing compassionate, professional, and
                    reliable nursing care for all stages of life.
                </Typography>

                <Grid container spacing={4} justifyContent="center">
                    {[
                        {
                            title: "Home Care Service",
                            text: "Dignissim lobortis orci porta penatibus ornare blandit massa euismod cursus.",
                            icon: "🏠",
                        },
                        {
                            title: "Senior Care Service",
                            text: "Dignissim lobortis orci porta penatibus ornare blandit massa euismod cursus.",
                            icon: "👵",
                        },
                        {
                            title: "Intensive Care Service",
                            text: "Dignissim lobortis orci porta penatibus ornare blandit massa euismod cursus.",
                            icon: "💖",
                        },
                    ].map((service, i) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                            <Card
                                elevation={4}
                                sx={{
                                    borderRadius: 4,
                                    py: 4,
                                    transition: "0.3s",
                                    "&:hover": { transform: "translateY(-6px)" },
                                }}
                            >
                                <CardContent>
                                    <Typography variant="h3" sx={{ color: "#3FB8AF" }}>
                                        {service.icon}
                                    </Typography>
                                    <Typography variant="h6" sx={{ mt: 2, fontWeight: 600 }}>
                                        {service.title}
                                    </Typography>
                                    <Typography sx={{ mt: 1, color: "text.secondary" }}>
                                        {service.text}
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        sx={{
                                            mt: 3,
                                            backgroundColor: "#ECA3C3",
                                            borderRadius: 5,
                                            px: 4,
                                            "&:hover": { backgroundColor: "#E68BB2" },
                                        }}
                                    >
                                        Learn More →
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
            <Box>
                <EasyStepsSection />
            </Box>

            <Box>
                <OurCapabilities />
            </Box>

        </Box>
    );
};

export default AboutUs;
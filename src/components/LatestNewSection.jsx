import React from "react";
import { Box, Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const news = [
    {
        img: "https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg",
        date: "April 25, 2024",
        category: "Prevention",
        title: "5 Services That Let Seniors Stay in Their Homes",
        desc: "Facilisis neque facilisi sodales ex mollis id ornare mi letius amet porttitor.",
    },
    {
        img: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg",
        date: "April 25, 2024",
        category: "Home Care",
        title: "Home Care Services Aren’t Just for the Elderly",
        desc: "Facilisis neque facilisi sodales ex mollis id ornare mi letius amet porttitor.",
    },
    {
        img: "https://images.pexels.com/photos/7551672/pexels-photo-7551672.jpeg",
        date: "April 25, 2024",
        category: "Therapy",
        title: "Benefits Of Alternative And Complementary Therapies",
        desc: "Facilisis neque facilisi sodales ex mollis id ornare mi letius amet porttitor.",
    },
    {
        img: "https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg",
        date: "April 25, 2024",
        category: "Caregivers",
        title: "Taking Care When a Caregiver Isn’t There",
        desc: "Facilisis neque facilisi sodales ex mollis id ornare mi letius amet porttitor.",
    },
];

const LatestNewsSection = () => {
    return (
        <Box sx={{ py: 5, px: { xs: 5, sm: 7, md: 10 }, backgroundColor: "#fff" }}>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 800,
                    mb: 4,
                    textAlign: "left",
                    borderBottom: "3px solid #000",
                    display: "inline-block",
                }}
            >
                Latest News & Updated
            </Typography>

            <Grid container spacing={4}>
                {news.map((n, i) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                        <Card sx={{ boxShadow: "none" }}>
                            <CardMedia
                                component="img"
                                image={n.img}
                                alt={n.title}
                                sx={{
                                    borderRadius: "12px",
                                    height: 220,
                                    objectFit: "cover",
                                }}
                            />
                            <CardContent sx={{ mt: 2 }}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        color: "#999",
                                        mb: 1,
                                    }}
                                >
                                    <CalendarMonthIcon sx={{ fontSize: 16, mr: 0.5 }} /> {n.date}
                                    &nbsp; • &nbsp;
                                    <Typography component="span" sx={{ color: "#E91E63" }}>
                                        {n.category}
                                    </Typography>
                                </Typography>

                                <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3 }}
                                >
                                    {n.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: "#666" }}>
                                    {n.desc}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default LatestNewsSection;

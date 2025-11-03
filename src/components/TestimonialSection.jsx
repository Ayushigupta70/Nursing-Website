import React from "react";
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    Avatar,
    Stack,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

const testimonials = [
    {
        name: "Dave Miller",
        designation: "Designation",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
        review:
            "Per parturient eu sodales hendrerit maximus torquent eleifend. Ultricies hac consectetur si nibh tempor metus aliquam.",
    },
    {
        name: "Evelyn Moses",
        designation: "Designation",
        img: "https://randomuser.me/api/portraits/women/44.jpg",
        review:
            "Per parturient eu sodales hendrerit maximus torquent eleifend. Ultricies hac consectetur si nibh tempor metus aliquam.",
    },
    {
        name: "Mike Smith",
        designation: "Designation",
        img: "https://randomuser.me/api/portraits/men/50.jpg",
        review:
            "Per parturient eu sodales hendrerit maximus torquent eleifend. Ultricies hac consectetur si nibh tempor metus aliquam.",
    },
];

const TestimonialSection = () => {
    return (
        <Box sx={{ py: 5, px: { xs: 5, sm: 7, md: 10 }, backgroundColor: "#fff" }}>
            <Typography
                variant="h6"
                sx={{ color: "#E91E63", fontWeight: 'bold', textAlign: "center" }}
            >
                TESTIMONIAL
            </Typography>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 800,
                    textAlign: "center",
                    mt: 1,
                }}
            >
                Client Feedback & Reviews
            </Typography>
            <Typography
                variant="body1"
                sx={{
                    textAlign: "center",
                    mt: 2,
                    mb: 6,
                    color: "#666",
                    maxWidth: 700,
                    mx: "auto",
                }}
            >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </Typography>

            <Grid container spacing={4}>
                {testimonials.map((t, i) => (
                    <Grid size={{ xs: 12, md: 4 }} key={i}>
                        <Card
                            sx={{
                                p: 3,
                                borderRadius: "20px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon key={i} sx={{ color: "#FFC107", fontSize: 20 }} />
                                    ))}
                                </Stack>
                                <Typography variant="body1" sx={{ color: "#555", mb: 3 }}>
                                    {t.review}
                                </Typography>

                                <Stack direction="row" alignItems="center" spacing={2}>
                                    <Avatar src={t.img} sx={{ width: 60, height: 60 }} />
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                            {t.name}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#777" }}>
                                            {t.designation}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default TestimonialSection;

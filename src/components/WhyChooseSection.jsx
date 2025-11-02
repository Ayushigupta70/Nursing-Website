// import React from "react";
// import {
//     Box,
//     Grid,
//     Typography,
//     Paper,
//     Stack,
// } from "@mui/material";
// import CheckBoxIcon from "@mui/icons-material/CheckBox";
// import image from "../assets/portrait-of-multi-cultural-medical-team-standing-in-hospital-corridor-e1714026415808.jpg"
// const features = [
//     {
//         title: "Affordable Prices",
//         desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
//     {
//         title: "Professional Nurses",
//         desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
//     {
//         title: "Satisfaction Guarantee",
//         desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
//     {
//         title: "24/7 Support",
//         desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
// ];

// const WhyChooseUsSection = () => {
//     return (
//         <Box
//             sx={{
//                 py: 8,
//                 px: { xs: 2, md: 10 },
//                 backgroundColor: "#fff",
//                 display: "flex",
//                 justifyContent: "center",
//             }}
//         >
//             <Grid
//                 container
//                 spacing={6}
//                 alignItems="center"
//                 justifyContent="center"
//                 sx={{ maxWidth: 1300 }}
//             >
//                 {/* LEFT IMAGE */}
//                 <Grid item xs={12} md={6}>
//                     <Box
//                         component="img"
//                         src={image}
//                         alt="Nursing Team"
//                         sx={{
//                             width: "50%",
//                             borderRadius: "20px",
//                             boxShadow: "0px 10px 30px rgba(0,0,0,0.15)",
//                             objectFit: "cover",
//                         }}
//                     />
//                 </Grid>

//                 {/* RIGHT TEXT SECTION */}
//                 <Grid item xs={12} md={6}>
//                     <Typography
//                         variant="subtitle2"
//                         sx={{
//                             color: "#E91E63",
//                             fontWeight: "bold",
//                             mb: 1,
//                             letterSpacing: 1,
//                             textTransform: "uppercase",
//                         }}
//                     >
//                         Why Choose Us
//                     </Typography>

//                     <Typography
//                         variant="h4"
//                         sx={{
//                             fontWeight: "bold",
//                             mb: 2,
//                             lineHeight: 1.3,
//                             color: "#111",
//                         }}
//                     >
//                         You get better because we are better
//                     </Typography>

//                     <Typography
//                         variant="body1"
//                         sx={{
//                             color: "#555",
//                             mb: 4,
//                             maxWidth: 550,
//                             lineHeight: 1.7,
//                         }}
//                     >
//                         Iaculis convallis viverra arcu sagittis nostra blandit adipiscing ornare litora et.
//                         Vivamus tincidunt molestie leo parturient dui primis platea per lobortis sagittis etiam.
//                         Ridiculus montes urna tempor vestibulum.
//                     </Typography>

//                     {/* FEATURES */}
//                     <Grid container spacing={3}>
//                         {features.map((feature, index) => (
//                             <Grid item xs={12} sm={6} key={index}>
//                                 <Paper
//                                     elevation={0}
//                                     sx={{
//                                         display: "flex",
//                                         alignItems: "flex-start",
//                                         gap: 2,
//                                         p: 1,
//                                         backgroundColor: "transparent",
//                                         boxShadow: "none",
//                                     }}
//                                 >
//                                     <Box
//                                         sx={{
//                                             width: 45,
//                                             height: 45,
//                                             borderRadius: "10px",
//                                             backgroundColor: "#D5EFEC",
//                                             display: "flex",
//                                             alignItems: "center",
//                                             justifyContent: "center",
//                                             flexShrink: 0,
//                                         }}
//                                     >
//                                         <CheckBoxIcon sx={{ color: "#3FB8AF", fontSize: 28 }} />
//                                     </Box>
//                                     <Stack spacing={0.5}>
//                                         <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
//                                             {feature.title}
//                                         </Typography>
//                                         <Typography variant="body2" sx={{ color: "#666" }}>
//                                             {feature.desc}
//                                         </Typography>
//                                     </Stack>
//                                 </Paper>
//                             </Grid>
//                         ))}
//                     </Grid>
//                 </Grid>
//             </Grid>
//         </Box>
//     );
// };

// export default WhyChooseUsSection;

import React from "react";
import {
    Box,
    Grid,
    Typography,
    Paper,
    Stack,
} from "@mui/material";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import image from "../assets/portrait-of-multi-cultural-medical-team-standing-in-hospital-corridor-e1714026415808.jpg"
const features = [
    {
        title: "Affordable Prices",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        title: "Professional Nurses",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        title: "Satisfaction Guarantee",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        title: "24/7 Support",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
];

const WhyChooseUsSection = () => {
    return (
        <Box
            sx={{
                py: 8,
                px: { xs: 1, sm: 2, md: 3 },
                backgroundColor: "#fff",
                display: "flex",
                justifyContent: "center",
            }}
        >
            <Grid
                container
                spacing={1}
                alignItems="center"
                justifyContent="center"

            >
                {/* LEFT IMAGE */}
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Box
                        component="img"
                        src={image}
                        alt="Nursing Team"
                        sx={{
                            width: "95%",
                            height: "85vh",
                            borderRadius: "20px",
                            boxShadow: "0px 10px 30px rgba(0,0,0,0.15)",
                            objectFit: "cover",
                        }}
                    />
                </Grid>

                {/* RIGHT TEXT SECTION */}
                <Grid size={{ xs: 12, sm: 6, md: 6 }} px={{ xs: 1, sm: 2, md: 3 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            color: "#E91E63",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                        }}
                    >
                        Why Choose Us
                    </Typography>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: "bold",
                            py: 3,
                            color: "#111",
                        }}
                    >
                        You get better because <br /> we are better
                    </Typography>

                    <Typography
                        variant="p"
                        sx={{
                            color: "#555",
                        }}
                    >
                        Iaculis convallis viverra arcu sagittis nostra blandit adipiscing ornare litora et.
                        Vivamus tincidunt molestie leo parturient dui primis platea per lobortis sagittis etiam.
                        Ridiculus montes urna tempor vestibulum.
                    </Typography>

                    {/* FEATURES */}
                    <Grid container spacing={3} py={3}>
                        {features.map((feature, index) => (
                            <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 2,
                                        backgroundColor: "transparent",
                                        boxShadow: "none",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 50,
                                            height: 50,
                                            borderRadius: "10px",
                                            backgroundColor: "#D5EFEC",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <CheckBoxIcon sx={{ color: "#3FB8AF", fontSize: 28 }} />
                                    </Box>
                                    <Stack spacing={0.5}>
                                        <Typography variant="subtitle1" sx={{ fontSize: '18px', fontWeight: 'bold' }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="p" sx={{ fontSize: '18px', color: "#666" }}>
                                            {feature.desc}
                                        </Typography>
                                    </Stack>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

export default WhyChooseUsSection;
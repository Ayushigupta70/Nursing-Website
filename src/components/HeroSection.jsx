import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Divider
} from '@mui/material';
import image from "../assets/image.png"
const HeroSection = () => {
    return (
        <Box
            sx={{
                background: 'linear-gradient( #3FB8AF, #3FB8AF 100%)',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background Pattern */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '45%',
                    height: '100%',
                    background: `url(${image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    display: { xs: 'none', md: 'block', sm: 'block' },
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
                <Grid container spacing={4} alignItems="center">
                    {/* Left Content */}
                    <Grid item xs={12} md={6}>
                        <Box>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: '2.8rem', md: '3.5rem', lg: '4.2rem' },
                                    fontWeight: 700,
                                    lineHeight: 1.1,
                                    color: 'white',
                                    mb: 3,
                                    fontFamily: '"Georgia", serif',
                                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                                }}
                            >
                                Living With Heart,<br />
                                <Box
                                    component="span"
                                    sx={{
                                        color: '#FFD700',
                                        fontStyle: 'italic',
                                    }}
                                >
                                    Loving With Care
                                </Box>
                            </Typography>

                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'rgba(255,255,255,0.9)',
                                    fontSize: '1.1rem',
                                    lineHeight: 1.6,
                                    mb: 4,
                                    fontWeight: 400,
                                    fontFamily: '"Arial", sans-serif',
                                    maxWidth: '500px',
                                }}
                            >
                                Sed ex vivamus lacinia erat neque. Diam dui augue turpis dignissim mus
                                cubilia tristique consequat sollicitudin eu adipiscing.
                            </Typography>

                            <Divider
                                sx={{
                                    my: 4,
                                    borderColor: 'rgba(255,255,255,0.3)',
                                    borderWidth: 2,
                                    width: '60px',
                                }}
                            />

                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    backgroundColor: '#FF6B6B',
                                    color: 'white',
                                    px: 6,
                                    py: 1.8,
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    borderRadius: '30px',
                                    textTransform: 'none',
                                    fontFamily: '"Arial", sans-serif',
                                    boxShadow: '0 4px 15px rgba(255,107,107,0.4)',
                                    '&:hover': {
                                        backgroundColor: '#FF5252',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(255,107,107,0.6)',
                                    },
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                Get Started
                            </Button>
                        </Box>
                    </Grid>

                    {/* Right Side - Empty for background image */}
                    <Grid item xs={12} md={6}>
                        {/* Background image handled by absolute positioned box */}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default HeroSection;
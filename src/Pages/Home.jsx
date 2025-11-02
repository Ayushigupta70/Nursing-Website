import React from 'react'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutCare'
import AboutCare from '../components/AboutSection';
import OurServiceSection from '../components/ServicesSection';
import StatsBar from '../components/StatsBar';
import WhyChooseUsSection from '../components/WhyChooseSection';
import SpecialOfferSection from '../components/SpecialOffer';
import EasyStepsSection from '../components/EasyStepsSection';
import TestimonialSection from '../components/TestimonialSection';
import LatestNewsSection from '../components/LatestNewSection';

const Home = () => {
    return (
        <div>
            <HeroSection />
            <AboutCare />
            <AboutSection />
            <OurServiceSection />
            <StatsBar />
            <WhyChooseUsSection />
            <SpecialOfferSection />
            <EasyStepsSection />
            <TestimonialSection />
            <LatestNewsSection />
        </div>
    )
}

export default Home

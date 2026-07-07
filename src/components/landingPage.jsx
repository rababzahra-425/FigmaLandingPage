import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import WhatWeDo from "./WhatWeDo";
import AboutUs from "./AboutUs";
import RecentWork from "./RecentWork";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function AgencyLandingPage() {
    return (
        <div className="landing-page-root">
            <Navbar />
            <main>
                <div id="home"><Hero /></div>
                <div id="services"><WhatWeDo /></div>
                <div id="about"><AboutUs /></div>
                <div id="portfolio"><RecentWork /></div>
                <div id="testimonial"><Testimonials /></div>
            </main>
            <div id="contact"><Footer /></div>
        </div>
    );
}
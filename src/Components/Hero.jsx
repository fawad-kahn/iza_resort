import React, { useEffect } from 'react';

import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

import pic1 from '../assets/Images/m1.jpg';
import pic2 from '../assets/Images/m2.jpg';
import pic3 from '../assets/Images/m3.jpg';
import pic4 from '../assets/Images/m4.jpg';
import pic5 from '../assets/Images/m5.jpg';
import pic6 from '../assets/Images/m6.jpg';
import pic7 from '../assets/Images/slider1.jpg';
import pic8 from '../assets/Images/slider2.jpg';
import pic9 from '../assets/Images/slider3.jpg';
import pic10 from '../assets/Images/slider4.jpg';

const images = [
    pic1, pic2, pic3, pic4, pic5,
    pic6, pic7, pic8, pic9, pic10
];

const Hero = () => {

    useEffect(() => {
        const handleScroll = () => {
            const backToTop = document.getElementById('backToTop');

            if (backToTop) {
                backToTop.classList.toggle('show', window.scrollY > 300);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <section className="resort-slider-section" id="slider-section">

                <div className="slider-heading">
                    <span className="slider-subtitle">DISCOVER THE EXPERIENCE</span>
                    <h2>Explore Our <span>Beautiful Resort</span></h2>
                    <p>
                        Experience unforgettable moments surrounded by
                        comfort, luxury, and natural beauty.
                    </p>
                </div>

                <Splide
                    className="resort-splide"
                    options={{
                        type: 'loop',
                        perPage: 3,
                        perMove: 1,
                        gap: '25px',
                        autoplay: true,
                        interval: 3000,
                        speed: 1000,
                        pauseOnHover: true,
                        pauseOnFocus: true,
                        resetProgress: false,
                        arrows: true,
                        pagination: true,
                        drag: true,
                        focus: 'center',
                        trimSpace: false,
                        padding: '5%',
                        breakpoints: {
                            1024: {
                                perPage: 2,
                                gap: '18px',
                            },
                            768: {
                                perPage: 2,
                                gap: '15px',
                                padding: '3%',
                            },
                            550: {
                                perPage: 1,
                                gap: '15px',
                                padding: '12%',
                            }
                        }
                    }}
                    aria-label="IZA Resorts image gallery"
                >

                    {images.map((image, index) => (
                        <SplideSlide key={index}>
                            <div className="resort-slide-card">

                                <img
                                    src={image}
                                    alt={`IZA Resorts gallery ${index + 1}`}
                                    loading={index < 3 ? 'eager' : 'lazy'}
                                />

                                <div className="slide-overlay">
                                    <span className="slide-number">
                                        0{index + 1} / 10
                                    </span>

                                    <div className="slide-content">
                                        <span>IZA RESORTS</span>
                                        <h3>Moments of Luxury</h3>
                                    </div>
                                </div>

                            </div>
                        </SplideSlide>
                    ))}

                </Splide>

                <div className="slider-bottom-text">
                    <span>YOUR PERFECT GETAWAY</span>
                    <span className="slider-line"></span>
                    <span>EXPLORE • RELAX • ENJOY</span>
                </div>

            </section>

            <button
                id="backToTop"
                className="back-to-top"
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                ↑
            </button>
        </>
    );
};

export default Hero;

import React, { useState, useEffect, useRef } from 'react';
import logo from '../assets/Images/logoswp.png';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navbarRef = useRef(null);

    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target)
            ) {
                closeMenu();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Rooms & Packages', href: '#rooms' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Menu', href: '#menu' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className="hd" id="home">
            <nav className="navbar" ref={navbarRef}>

                {/* LOGO AND BRAND */}
                <div className="brand">
                    <a href="#home" onClick={closeMenu}>
                        <img src={logo} alt="IZA Resorts Logo" />
                    </a>

                    <h2>
                        IZA <span>Resorts</span>
                    </h2>
                </div>

                {/* NAVIGATION LINKS */}
                <div
                    className={`links ${menuOpen ? 'active' : ''}`}
                    id="navigation-menu"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* MOBILE BOOK NOW BUTTON */}
                    <a
                        href="#book-now"
                        className="mobile-book-btn"
                        onClick={closeMenu}
                    >
                        Book Now <span>↗</span>
                    </a>
                </div>

                {/* DESKTOP BOOK NOW BUTTON */}
                <a
                    href="#book-now"
                    className="desktop-book-btn"
                >
                    Book Now <span>↗</span>
                </a>

                {/* MOBILE MENU BUTTON */}
                <button
                    className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="navigation-menu"
                    type="button"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </nav>
        </header>
    );
};

export default Navbar;
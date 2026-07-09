'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately to check page reload scroll state

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Custom Furniture', href: '/custom' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'Our Story', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={styles.wrapper}>
      {/* Announcement Bar */}
      <div className={styles.announcement}>
        Free delivery on orders above ₹25,000 | Handcrafted to order in 3-4 weeks
      </div>

      {/* Main Header */}
      <div className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logoContainer} id="header-logo">
            <Image
              src="/images/aarnik-logo-v3.png"
              alt="Aarnik Living Logo"
              width={110}
              height={38}
              className={styles.logoImage}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.nav}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Hamburger */}
          <div className={styles.actions}>
            {/* Search Button */}
            <button className={styles.iconButton} aria-label="Search" id="btn-search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            {/* Wishlist Link */}
            <Link href="#" className={styles.iconButton} aria-label="Wishlist" id="btn-wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </Link>

            {/* Cart Link with Badge */}
            <Link href="#" className={styles.iconButton} aria-label="Shopping Cart" id="btn-cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className={styles.badge}>2</span>
            </Link>

            {/* Hamburger for Mobile */}
            <button
              className={styles.menuButton}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              id="btn-mobile-menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
        <div className={styles.backdrop} onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className={styles.drawer}>
          <div className={styles.drawerHeader}>
            <div className={styles.logoContainer}>
              <Image
                src="/images/aarnik-logo-v3.png"
                alt="Aarnik Living Logo"
                width={110}
                height={38}
                className={styles.logoImage}
                priority
              />
            </div>
            <button
              className={styles.closeButton}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              id="btn-close-mobile-menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <nav className={styles.drawerNav}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={styles.drawerLink}
                onClick={handleLinkClick}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className={styles.drawerFooter}>
            <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--color-walnut)' }}>EXPERIENCE LUXURY</p>
            <div className={styles.drawerContactInfo}>
              <span>hello@aarnikliving.com</span>
              <span>+91 98765 43210</span>
              <span>Workshop: Sikar, Rajasthan</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

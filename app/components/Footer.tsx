'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className={styles.wrapper}>
      {/* Trust Strip */}
      <div className={styles.trustStrip}>
        <div className={styles.trustContainer}>
          {/* Item 1 */}
          <div className={styles.trustItem}>
            <div className={styles.trustIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
            </div>
            <div>
              <h4 className={styles.trustTitle}>White-Glove Delivery</h4>
              <p className={styles.trustDesc}>Free delivery & in-home assembly</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className={styles.trustItem}>
            <div className={styles.trustIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
              </svg>
            </div>
            <div>
              <h4 className={styles.trustTitle}>Easy returns</h4>
              <p className={styles.trustDesc}>7-day hassle-free return window</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className={styles.trustItem}>
            <div className={styles.trustIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <div>
              <h4 className={styles.trustTitle}>10-Year Warranty</h4>
              <p className={styles.trustDesc}>Guaranteed structural integrity</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className={styles.trustItem}>
            <div className={styles.trustIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <div>
              <h4 className={styles.trustTitle}>WhatsApp Support</h4>
              <p className={styles.trustDesc}>Direct help from design experts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className={styles.footerMain}>
        <div className={styles.grid}>
          {/* Column 1 */}
          <div className={styles.brandCol}>
            <span className={styles.logo}>AARNIK LIVING</span>
            <p className={styles.description}>
              Modern, elegant, and high-quality home furniture. Thoughtfully designed and handcrafted in Sikar, Rajasthan using premium solid wood.
            </p>
            <div className={styles.socials}>
              <Link href="#" className={styles.socialLink} aria-label="Instagram">
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>IG</span>
              </Link>
              <Link href="#" className={styles.socialLink} aria-label="Pinterest">
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>PIN</span>
              </Link>
              <Link href="#" className={styles.socialLink} aria-label="YouTube">
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>YT</span>
              </Link>
              <Link href="#" className={styles.socialLink} aria-label="Facebook">
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>FB</span>
              </Link>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className={styles.colTitle}>Shop</h4>
            <ul className={styles.linksList}>
              <li><Link href="/shop?category=sofas" className={styles.link}>Sofas & Seating</Link></li>
              <li><Link href="/shop?category=beds" className={styles.link}>Beds & Bedroom</Link></li>
              <li><Link href="/shop?category=dining" className={styles.link}>Dining Room</Link></li>
              <li><Link href="/shop?category=tables" className={styles.link}>Coffee Tables</Link></li>
              <li><Link href="/custom" className={styles.link}>Custom Design</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.linksList}>
              <li><Link href="/about" className={styles.link}>Our Story</Link></li>
              <li><Link href="/craftsmanship" className={styles.link}>3D Craftsmanship</Link></li>
              <li><Link href="/about#materials" className={styles.link}>Sourcing & Materials</Link></li>
              <li><Link href="#" className={styles.link}>Journal</Link></li>
              <li><Link href="#" className={styles.link}>Careers</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>Stay Inspired</h4>
            <p className={styles.newsletterText}>
              Design tips, new collections, and exclusive updates — delivered to your inbox.
            </p>
            <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address for newsletter"
                id="newsletter-email"
              />
              <button type="submit" className={styles.submitBtn} id="btn-subscribe">
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
            {subscribed && (
              <p style={{ fontSize: '0.8rem', color: 'var(--color-gold)', marginTop: '0.25rem' }}>
                Thank you! You are now subscribed.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Aarnik Living. All rights reserved. Made in India.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="#" className={styles.bottomLink}>Privacy Policy</Link>
            <Link href="#" className={styles.bottomLink}>Terms of Service</Link>
            <Link href="#" className={styles.bottomLink}>Grievance Officer</Link>
          </div>
          <div className={styles.payments}>
            <span style={{ fontSize: '0.75rem', color: '#8c9c93', marginRight: '0.5rem' }}>Secure Payments:</span>
            <span style={{ fontSize: '0.9rem', color: '#b1bdb6', fontWeight: 500 }}>UPI · Card · Netbanking · EMI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

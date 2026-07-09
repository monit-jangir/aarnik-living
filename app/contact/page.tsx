'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Enquiry',
      message: '',
    });
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => (prev === index ? null : index));
  };

  const faqs = [
    {
      q: 'Do you deliver to my city?',
      a: 'We ship all over India, focusing heavily on top metros including Bangalore, Mumbai, Pune, Chennai, Hyderabad, Delhi NCR, Ahmedabad, and Kolkata. For remote or Tier-3 cities, please contact us with your pincode so we can verify transport routes.'
    },
    {
      q: 'Are shipping and installation free?',
      a: 'Yes! We offer free shipping and free professional in-home assembly/installation for all orders above ₹25,000. For orders below ₹25,000, a small transport charge of ₹990 is added at checkout.'
    },
    {
      q: 'Can I visit a showroom to see the wood quality?',
      a: 'Currently, we operate as a digital-first D2C brand to avoid high retail markup costs, passing the savings directly to you. To help you feel confident in your purchase, we offer a free Material Swatch Kit delivered to your home within 3-5 days containing actual wood samples and fabric pieces.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 7-day hassle-free return window for all standard (non-customized) furniture pieces if they are received damaged, defective, or differ from what was ordered. For customized orders, we do not accept returns since they are custom-built to your dimensions, but we will repair or replace any parts exhibiting manufacturing defects immediately.'
    },
    {
      q: 'What payment options do you support?',
      a: 'We support all major payment options: UPI, Credit/Debit cards, Netbanking, No-Cost EMI options (via leading banks and cardless credit partners like Razorpay, ZestMoney, etc.), and standard Cash on Delivery (COD) for orders up to ₹20,000.'
    }
  ];

  return (
    <div className={styles.page}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link href="/" className={styles.breadcrumbLink}>Home</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>Contact</span>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.subtitle}>
          Have a question about our collections or need help with a custom design? We are here to help.
        </p>
      </div>

      {/* Layout Grid */}
      <div className={styles.layout}>
        {/* Left Column: Form Card */}
        <div className={styles.formCard}>
          {!submitted ? (
            <>
              <h2 className={styles.formTitle}>Send Us A Message</h2>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-name" className={styles.label}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    id="contact-name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-email" className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="contact-email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-phone" className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    id="contact-phone"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-subject" className={styles.label}>Subject</label>
                  <select
                    name="subject"
                    id="contact-subject"
                    className={styles.select}
                    value={formData.subject}
                    onChange={handleInputChange}
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Custom Furniture Design">Custom Furniture Design</option>
                    <option value="Order Tracking">Order Status / Tracking</option>
                    <option value="Trade / Architect Program">Trade & Architect Program</option>
                    <option value="Warranty / Returns">Warranty & Returns</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-msg" className={styles.label}>Your Message</label>
                  <textarea
                    name="message"
                    id="contact-msg"
                    placeholder="How can we help you?"
                    className={`${styles.select} ${styles.textarea}`}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn} id="btn-contact-submit">
                  Send Message
                </button>
              </form>
            </>
          ) : (
            <div className={styles.successCard}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Message Sent!</h3>
              <p className={styles.successText} style={{ marginBottom: '1rem' }}>
                Thank you for reaching out. We have received your query.
              </p>
              <p className={styles.successText}>
                Our team will review your message and get back to you via email or phone within the next 12 to 24 hours.
              </p>
              <button className={styles.btnReset} onClick={() => setSubmitted(false)} id="btn-contact-reset">
                Send Another Message
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Info Panel */}
        <div className={styles.infoPanel}>
          <div>
            <h2 className={styles.infoTitle}>Get in Touch</h2>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>Feel free to contact us via direct channels.</p>
          </div>

          <div className={styles.infoList}>
            {/* Email */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>✉</div>
              <div>
                <h4 className={styles.infoLabel}>Email Support</h4>
                <p className={styles.infoValue}>
                  hello@aarnikliving.com <br />
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>For order updates and custom inquiries</span>
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📞</div>
              <div>
                <h4 className={styles.infoLabel}>Call Support</h4>
                <p className={styles.infoValue}>
                  +91 98765 43210 <br />
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>Mon-Sat · 10 AM to 7 PM</span>
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>💬</div>
              <div>
                <h4 className={styles.infoLabel}>WhatsApp chat</h4>
                <p className={styles.infoValue}>
                  +91 98765 43210 <br />
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>Connect instantly with a design expert</span>
                </p>
              </div>
            </div>

            {/* Address */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📍</div>
              <div>
                <h4 className={styles.infoLabel}>Our Workshop</h4>
                <p className={styles.infoValue}>
                  Industrial Area Phase II, Sikar, Rajasthan, India - 342001
                </p>
              </div>
            </div>
          </div>

          {/* Embedded Map Visual Box */}
          <div className={styles.mapWrapper}>
            <div className={styles.mapText}>
              🗺️ <br />
              <span style={{ fontSize: '0.9rem', color: '#4A4A4A' }}>Aarnik Living Workshop Location</span> <br />
              <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: '#777' }}>Sikar, Rajasthan, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.header} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className={styles.title} style={{ fontSize: '2rem' }}>Need Quick Answers?</h2>
          <p className={styles.subtitle}>Check out our most frequently asked support questions.</p>
        </div>

        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqHeader}
                onClick={() => toggleFaq(index)}
                aria-expanded={activeFaq === index}
                id={`btn-contact-faq-${index}`}
              >
                <span>{faq.q}</span>
                <span className={`${styles.faqIcon} ${activeFaq === index ? styles.faqIconActive : ''}`}>+</span>
              </button>
              {activeFaq === index && (
                <div className={styles.faqBody}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

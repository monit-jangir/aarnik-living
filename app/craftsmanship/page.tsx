'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function CraftsmanshipPage() {
  const steps = [
    {
      id: "01",
      stage: "RESPONSIBLE FORESTRY",
      title: "Government-Managed Arid Forests",
      description: "We source our timber exclusively from government-regulated arid forests in Rajasthan and Punjab. The harsh, dry climate of the Sikar region slows tree growth, producing dense, compact grains with rich golden-brown swirls and natural resistance to decay.",
      quote: "Dense, compact grains forged by the dry desert winds of Rajasthan.",
      metrics: [
        { label: "SPECIES", value: "Dalbergia sissoo (Sheesham)" },
        { label: "TIMBER DENSITY", value: "780 - 830 kg/m³" },
        { label: "GRAIN STRUCTURE", value: "Tightly Interlocking" },
        { label: "ORIGIN REGION", value: "Sikar, Rajasthan" }
      ]
    },
    {
      id: "02",
      stage: "MOISTURE EQUILIBRATION",
      title: "45-Day Chamber Seasoning",
      description: "To prevent post-purchase warping, twisting, or splitting, raw timber is seasoned for 45 days in digital kilns. We slowly reduce moisture levels to achieve the perfect equilibrium (8-12%) matching urban Indian micro-climates.",
      quote: "8% to 12% moisture: the golden ratio for wood stability.",
      metrics: [
        { label: "CHAMBER TEMP", value: "42.6° C" },
        { label: "AMBIENT HUMIDITY", value: "18.0%" },
        { label: "TARGET MOISTURE", value: "8.0% - 12.0%" },
        { label: "SEASONING DURATION", value: "45 Days" }
      ]
    },
    {
      id: "03",
      stage: "STRUCTURAL INTEGRITY",
      title: "Quality & Plank Inspection",
      description: "Every single seasoned plank undergoes a rigorous inspection to check the wood's structural integrity. We check for knots, moisture nodes, and air cavities that are invisible to the naked eye, discarding weak timbers before shaping.",
      quote: "Rigorous plank selection ensures zero internal structural flaws.",
      metrics: [
        { label: "INSPECTION LEVEL", value: "Zero-Cavity Verification" },
        { label: "FIBER ALIGNMENT", value: "Linear Grain Selection" },
        { label: "THICKNESS TOLERANCE", value: "±0.1 mm precision" },
        { label: "TIMBER GRADE", value: "A+ Premium Solid Wood" }
      ]
    },
    {
      id: "04",
      stage: "GENERATIONAL STRENGTH",
      title: "Artisan Wood-on-Wood Joinery",
      description: "We bypass standard metal screws, staples, and cheap glue that expand and loosen over time. Instead, our master Sikar artisans assemble structural frames using classical Mortise & Tenon joinery, allowing the wood to breathe naturally with the seasons.",
      image: "/images/craftsman-workshop.png",
      metrics: [
        { label: "JOINT TYPE", value: "Hand-Cut Mortise & Tenon" },
        { label: "JOINT TOLERANCE", value: "< 0.05 mm precision" },
        { label: "HARDWARE ELEMENTS", value: "0% Metal Screws" },
        { label: "WARRANTY PERIOD", value: "10-Year Structural" }
      ]
    }
  ];

  return (
    <div className={styles.pageContainer}>
      {/* Editorial Page Header */}
      <header className={styles.headerSection}>
        <span className={styles.headerLabel}>AI-DRIVEN ARTISANSHIP</span>
        <h1 className={styles.headerTitle}>The Art of Sikar Craftsmanship</h1>
        <p className={styles.headerDesc}>
          Discover how we combine natural desert materials with Sikar's heritage joinery techniques to create solid wood furniture that lasts for generations.
        </p>
      </header>

      {/* Steps Narrative List */}
      <main className={styles.narrativeList}>
        {steps.map((step, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={step.id}
              className={`${styles.stepSection} ${isEven ? styles.sectionNormal : styles.sectionReverse}`}
            >
              {/* Text Column */}
              <div className={styles.textColumn}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepNumber}>{step.id}</span>
                  <span className={styles.stepStage}>{step.stage}</span>
                </div>
                
                <h2 className={styles.stepTitle}>{step.title}</h2>
                <p className={styles.stepDesc}>{step.description}</p>

                {/* Minimalist Metrics Table */}
                <div className={styles.metricsGrid}>
                  {step.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className={styles.metricItem}>
                      <span className={styles.metricLabel}>{metric.label}</span>
                      <span className={styles.metricValue}>{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Showcase Column */}
              <div className={styles.visualColumn}>
                {step.image ? (
                  <div className={styles.imageContainer}>
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={styles.stepImage}
                      priority={index === 0}
                    />
                  </div>
                ) : (
                  <div className={styles.quoteCard}>
                    <span className={styles.quoteMark}>“</span>
                    <p className={styles.quoteText}>{step.quote}</p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </main>

      {/* Page Footer / Next Call-to-action */}
      <footer className={styles.footerSection}>
        <h3 className={styles.footerTitle}>Design Your Custom Piece</h3>
        <p className={styles.footerDesc}>
          Ready to put our craftsmanship to the test? Work directly with our designers to configure your custom solid wood furniture.
        </p>
        <Link href="/custom" className={styles.ctaButton}>
          Start Custom Configurator
        </Link>
      </footer>
    </div>
  );
}

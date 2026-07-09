'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

// 6 products for the horizontal carousel
const signatureProducts = [
  {
    name: 'Soma 3-Seater Sofa',
    wood: 'Sheesham Wood',
    price: '₹45,990',
    originalPrice: '₹54,990',
    image: '/images/product-sofa.png',
    slug: 'soma-3-seater-sofa',
    badge: 'Signature',
  },
  {
    name: 'Vertex Storage Bed (King)',
    wood: 'Teak Wood',
    price: '₹62,990',
    originalPrice: '₹74,990',
    image: '/images/product-bed.png',
    slug: 'vertex-storage-bed',
    badge: 'Popular',
  },
  {
    name: 'Slab Dining Table',
    wood: 'Sheesham Wood',
    price: '₹38,990',
    originalPrice: '₹46,990',
    image: '/images/product-dining.png',
    slug: 'slab-6-seater-dining-table',
    badge: 'Artisan',
  },
  {
    name: 'Arc Accent Chair',
    wood: 'Walnut Wood',
    price: '₹18,990',
    originalPrice: '₹24,990',
    image: '/images/product-accent-chair.png',
    slug: 'arc-accent-chair',
    badge: 'Best Seller',
  },
  {
    name: 'Canyon Coffee Table',
    wood: 'Sheesham Wood',
    price: '₹15,990',
    originalPrice: '₹19,990',
    image: '/images/product-coffee-table.png',
    slug: 'canyon-coffee-table',
    badge: 'Trending',
  },
  {
    name: 'Float Platform Bed',
    wood: 'Mango Wood',
    price: '₹52,990',
    originalPrice: '₹64,990',
    image: '/images/hero-bedroom.png',
    slug: 'float-platform-bed',
    badge: 'New',
  },
];

export default function Home() {
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealActive);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className={styles.hero}>
        <Image
          src="/images/hero-luxury-living.png"
          alt="Aarnik Luxury Living Room furniture showcase"
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>ARAVALI</h1>
          <p className={styles.heroSubtitle}>COLLECTION</p>
          <span className={styles.heroTagline}>Luxe Redefined</span>
          <div className={styles.heroButtons}>
            <Link 
              href="/shop?room=Living Room" 
              className={styles.btnOutlineHero} 
              id="btn-hero-explore"
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (Shop by Room) */}
      <section ref={addToRefs} className={`${styles.section} ${styles.reveal}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Shop by Room</h2>
          <p className={styles.sectionSub}>Discover beautifully curated collections designed for every corner of your home.</p>
        </div>
        <div className="container">
          <div className={styles.categoryGrid}>
            {/* Category 1 */}
            <Link href="/shop?room=Living Room" className={styles.categoryCard}>
              <Image
                src="/images/hero-living-room.png"
                alt="Living Room"
                className={styles.categoryImage}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>Living Room</h3>
              </div>
            </Link>

            {/* Category 2 */}
            <Link href="/shop?room=Bedroom" className={styles.categoryCard}>
              <Image
                src="/images/hero-bedroom.png"
                alt="Bedroom"
                className={styles.categoryImage}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>Bedroom</h3>
              </div>
            </Link>

            {/* Category 3 */}
            <Link href="/shop?room=Dining Room" className={styles.categoryCard}>
              <Image
                src="/images/product-dining.png"
                alt="Dining Room"
                className={styles.categoryImage}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>Dining Room</h3>
              </div>
            </Link>

            {/* Category 4 */}
            <Link href="/shop?room=Home Office" className={styles.categoryCard}>
              <Image
                src="/images/product-coffee-table.png"
                alt="Home Office"
                className={styles.categoryImage}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>Home Office</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. USP STRIP (The Aarnik Difference) */}
      <section className={styles.uspStrip}>
        <div className={styles.uspGrid}>
          <div className={styles.uspItem}>
            <div className={styles.uspIcon}>🪵</div>
            <h3 className={styles.uspTitle}>Solid Wood Only</h3>
            <p className={styles.uspDesc}>Crafted from sustainably sourced premium Sheesham, Teak, and Mango wood.</p>
          </div>
          <div className={styles.uspItem}>
            <div className={styles.uspIcon}>🎨</div>
            <h3 className={styles.uspTitle}>Fully Customizable</h3>
            <p className={styles.uspDesc}>Choose size, wood, fabric, and finish to make it uniquely yours.</p>
          </div>
          <div className={styles.uspItem}>
            <div className={styles.uspIcon}>📐</div>
            <h3 className={styles.uspTitle}>Made for Your Space</h3>
            <p className={styles.uspDesc}>No standard sizes. We custom-fit furniture precisely to your room dimensions.</p>
          </div>
          <div className={styles.uspItem}>
            <div className={styles.uspIcon}>🛡️</div>
            <h3 className={styles.uspTitle}>10-Year Warranty</h3>
            <p className={styles.uspDesc}>Built to last generations with structural joint and wood integrity guarantee.</p>
          </div>
        </div>
      </section>

      {/* 4. FEATURED COLLECTION (Signature Collection) */}
      <section ref={addToRefs} className={`${styles.section} ${styles.reveal}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>The Signature Collection</h2>
          <p className={styles.sectionSub}>Our most loved, hand-polished heritage solid wood furniture pieces.</p>
        </div>
        <div className={styles.carouselWrapper}>
          <div className={styles.carousel}>
            {signatureProducts.map((prod, index) => (
              <div key={index} className={styles.productCard}>
                <div className={styles.productImageWrapper}>
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    className={styles.productImage}
                    fill
                    sizes="(max-width: 640px) 280px, 320px"
                  />
                  {prod.badge && <span className={styles.badge}>{prod.badge}</span>}
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.woodBadge}>{prod.wood}</span>
                  <h3 className={styles.productName}>{prod.name}</h3>
                  <div className={styles.priceWrapper}>
                    <span className={styles.price}>{prod.price}</span>
                    <span className={styles.originalPrice}>{prod.originalPrice}</span>
                  </div>
                  <Link href={`/shop/${prod.slug}`} className={styles.customizeBtn}>
                    Customize & View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOM FURNITURE CTA SECTION */}
      <section ref={addToRefs} className={`${styles.section} ${styles.customSection} ${styles.reveal}`}>
        <div className={styles.splitLayout}>
          <div className={styles.splitImageWrapper}>
            <Image
              src="/images/product-sofa-minimal-v2.png"
              alt="Aarnik custom solid wood sofa set"
              className={styles.splitImage}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className={styles.splitText}>
            <div>
              <h3 className={styles.plusHeader}>
                <span className={styles.plusSign}>+</span> Custom Sizing & Layouts
              </h3>
              <p className={styles.splitTextDesc}>
                Every Aarnik custom piece is tailored specifically to your home floor plan. Work directly with our design experts to specify length, depth, and height down to the millimeter to fit your living space perfectly.
              </p>
            </div>

            <div>
              <h3 className={styles.plusHeader}>
                <span className={styles.plusSign}>+</span> Curated Finishes & Fabrics
              </h3>
              <p className={styles.splitTextDesc}>
                Choose from our responsibly sourced solid timbers including Teak, Sheesham, and Mango wood, paired with over 80+ premium linens, cottons, and velvets to express your personal style.
              </p>
            </div>

            <div className={styles.splitButtonsRow}>
              <Link
                href="/custom"
                className={styles.btnPrimary}
                id="btn-custom-start"
              >
                Design Your Own
              </Link>
              <button
                className={styles.btnPrimary}
                id="btn-swatches-request-split"
                style={{ borderColor: 'rgba(26,26,26,0.3)' }}
                onClick={() => {
                  const el = document.getElementById('btn-swatches-request');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Order Free Swatches
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CRAFTSMANSHIP STORY */}
      <section className={`${styles.section} ${styles.storySection}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle} style={{ color: 'var(--color-off-white)' }}>The Art of Making</h2>
          <p className={styles.sectionSub} style={{ color: '#a8b2ac' }}>Behind every curve, joint, and grain is a story of dedication.</p>
        </div>
        <div className={styles.storyGrid}>
          <div className={styles.storyItem}>
            <div className={styles.numberCircle}>01</div>
            <h3 className={styles.storyTitle}>Sustainably Sourced</h3>
            <p className={styles.storyDesc}>
              We source our timber only from government-regulated forests in Punjab and Rajasthan. Seasoned for 45 days to resist humidity.
            </p>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.numberCircle}>02</div>
            <h3 className={styles.storyTitle}>Master Handcrafted</h3>
            <p className={styles.storyDesc}>
              Our wood is shaped by generational Sikar artisans using classical wood-on-wood joinery and hand-rubbed organic wax finish.
            </p>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.numberCircle}>03</div>
            <h3 className={styles.storyTitle}>White-Glove Delivery</h3>
            <p className={styles.storyDesc}>
              No flat-pack headaches. We ship directly to your home and our in-house professionals unbox, assemble, and position it perfectly.
            </p>
          </div>
        </div>
        <Link href="/about" className={styles.storyLink}>
          Meet Our Craftsmen
        </Link>
      </section>

      {/* 7. TESTIMONIALS */}
      <section ref={addToRefs} className={`${styles.section} ${styles.testimonialSection} ${styles.reveal}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>See Aarnik In Real Homes</h2>
          <p className={styles.sectionSub}>Honest feedback from homeowners who chose design and quality over compromise.</p>
        </div>
        <div className={styles.testimonialGrid}>
          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★★★★★</div>
            <p className={styles.quoteText}>
              "The Soma sofa is beautiful. The walnut finish coordinates perfectly with our vintage cabinets, and the linen cushion is incredibly comfortable. High-quality construction throughout."
            </p>
            <div className={styles.customerMeta}>
              <span className={styles.customerName}>Anjali Deshmukh</span>
              <span className={styles.customerCity}>Mumbai, India</span>
            </div>
          </div>
          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★★★★★</div>
            <p className={styles.quoteText}>
              "Ordering a custom 8-seater dining table was so easy. The team called, verified our door clearance, and drafted 3D drawings. The live edge sheesham wood top is gorgeous!"
            </p>
            <div className={styles.customerMeta}>
              <span className={styles.customerName}>Rohan Varma</span>
              <span className={styles.customerCity}>Bangalore, India</span>
            </div>
          </div>
          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★★★★★</div>
            <p className={styles.quoteText}>
              "Unlike other online retailers, Aarnik delivers fully built products with structural joints intact. Their 10-year warranty gives massive confidence. Best furniture purchase ever."
            </p>
            <div className={styles.customerMeta}>
              <span className={styles.customerName}>Kunal Sen</span>
              <span className={styles.customerCity}>Gurugram, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. JOURNAL PREVIEW */}
      <section ref={addToRefs} className={`${styles.section} ${styles.reveal}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>From the Journal</h2>
          <p className={styles.sectionSub}>Guides, care tips, and style ideas written by our expert designers.</p>
        </div>
        <div className="container">
          <div className={styles.journalGrid}>
            {/* Blog 1 */}
            <div className={styles.journalCard}>
              <div className={styles.journalImageWrapper}>
                <Image
                  src="/images/hero-living-room.png"
                  alt="Sheesham Wood"
                  className={styles.journalImage}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className={styles.journalContent}>
                <span className={styles.journalTag}>Buying Guide</span>
                <h3 className={styles.journalTitle}>Sheesham vs Teak Wood: Which is Better for Indian Climates?</h3>
                <Link href="#" className={styles.readMoreLink}>
                  Read More →
                </Link>
              </div>
            </div>

            {/* Blog 2 */}
            <div className={styles.journalCard}>
              <div className={styles.journalImageWrapper}>
                <Image
                  src="/images/craftsman-workshop.png"
                  alt="Furniture Care"
                  className={styles.journalImage}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className={styles.journalContent}>
                <span className={styles.journalTag}>Care Guide</span>
                <h3 className={styles.journalTitle}>5 Simple Rules to Protect Wooden Furniture During Monsoon</h3>
                <Link href="#" className={styles.readMoreLink}>
                  Read More →
                </Link>
              </div>
            </div>

            {/* Blog 3 */}
            <div className={styles.journalCard}>
              <div className={styles.journalImageWrapper}>
                <Image
                  src="/images/hero-bedroom.png"
                  alt="Interior Design"
                  className={styles.journalImage}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className={styles.journalContent}>
                <span className={styles.journalTag}>Style Guide</span>
                <h3 className={styles.journalTitle}>How to Layout a Bedroom Layout for Maximum Light</h3>
                <Link href="#" className={styles.readMoreLink}>
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. MATERIAL SWATCH CTA */}
      <section className={styles.swatchSection}>
        <div className={styles.swatchContent}>
          <h2 className={styles.swatchTitle}>Touch Before You Buy</h2>
          <p className={styles.swatchDesc}>
            Feel the quality of our woods and fabrics. Order a kit of 3 wood finish blocks and 5 fabric swatches delivered straight to your door, completely free.
          </p>
          <button className={styles.swatchBtn} id="btn-swatches-request">
            Order Free Swatches
          </button>
          <p className={styles.swatchNote}>Delivered within 3-5 business days. No payment or commitment required.</p>
        </div>
      </section>
    </div>
  );
}

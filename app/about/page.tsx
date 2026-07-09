import React from 'react';
import Image from 'next/image';
import styles from './page.module.css';

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image
          src="/images/hero-bedroom.png"
          alt="Premium bedroom suite"
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Our Story</h1>
          <p className={styles.heroSub}>Building furniture that tells your story.</p>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className={styles.section}>
        <div className={styles.storyGrid}>
          <div>
            <h2 className={styles.storyTitle}>Bespoke Furniture, Handcrafted for Modern Life</h2>
            <p className={styles.storyText}>
              Aarnik Living was born out of a simple frustration: the lack of choices for homeowners looking for premium, custom-sized wooden furniture online. Most online options are mass-produced with cheap particle board or MDF, while traditional offline options involve navigating complex Carpenter networks with no guarantees on timelines, pricing, or material authenticity.
            </p>
            <p className={styles.storyText}>
              We set out to create a bridge — bringing the absolute best Sikar artisan craftsmanship directly to you, coupled with design-friendly technology. We believe that your home is a reflection of your personality, and therefore, your furniture should be crafted to fit your specific space, materials, fabric, and finish preferences.
            </p>
          </div>
          <div className={styles.storyImageWrapper}>
            <Image
              src="/images/hero-living-room.png"
              alt="Coordinating wood living room set"
              className={styles.storyImage}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Brand Values Section */}
      <section className={`${styles.section} ${styles.valuesSection}`}>
        <div className={styles.valuesHeader}>
          <h2 className={styles.valuesTitle}>Our Core Values</h2>
          <p className={styles.valuesSub}>The guiding principles behind everything we design and craft.</p>
        </div>
        <div className="container">
          <div className={styles.valuesGrid}>
            {/* Value 1 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🪵</div>
              <div>
                <h3 className={styles.valueTitle}>Authentic Materials</h3>
                <p className={styles.valueDesc}>
                  We work only with genuine solid hardwoods. No compromise, no structural MDF, and complete transparency about what goes into your furniture.
                </p>
              </div>
            </div>

            {/* Value 2 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🛠️</div>
              <div>
                <h3 className={styles.valueTitle}>Generational Craft</h3>
                <p className={styles.valueDesc}>
                  Each joint is handcrafted by skilled artisans in Rajasthan using classical mortise-and-tenon joints built to survive for generations.
                </p>
              </div>
            </div>

            {/* Value 3 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🎨</div>
              <div>
                <h3 className={styles.valueTitle}>True Customization</h3>
                <p className={styles.valueDesc}>
                  Your home is not a catalog. We adapt sizes, fabric weaves, cushion densities, and polish tones to match your exact room details.
                </p>
              </div>
            </div>

            {/* Value 4 */}
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🤝</div>
              <div>
                <h3 className={styles.valueTitle}>Reliable Service</h3>
                <p className={styles.valueDesc}>
                  From free 3D layout consultation to proactive updates on WhatsApp and white-glove setup inside your home, we deliver trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Dark Section */}
      <section className={`${styles.section} ${styles.craftSection}`} id="craftsmanship">
        <div className={styles.craftContent}>
          <h2 className={styles.craftTitle}>Generations of Skill</h2>
          <p className={styles.craftDesc}>
            Our dedicated workshop is situated in the historic city of Sikar, Rajasthan. Here, our collective of over 50 skilled master woodworkers combines traditional hand-carving and hand-planing tools with modern wood seasoning kilns, turning raw logs into beautiful furniture pieces.
          </p>

          <div className={styles.statsBar}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Master Artisans</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>1,000+</span>
              <span className={styles.statLabel}>Pieces Crafted</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Solid Hardwood</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>10-Yr</span>
              <span className={styles.statLabel}>Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Sourcing Section */}
      <section className={styles.section} id="materials">
        <div className={styles.materialsHeader}>
          <h2 className={styles.storyTitle} style={{ textAlign: 'center', marginBottom: '1rem' }}>Our Woods</h2>
          <p style={{ textAlign: 'center', color: '#666', fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}>Understanding the timbers we shape.</p>
        </div>
        <div className="container">
          <div className={styles.materialsGrid}>
            {/* Sheesham */}
            <div className={styles.materialCard}>
              <h3 className={styles.woodType}>Sheesham Wood</h3>
              <p className={styles.materialDesc}>
                Indian Rosewood, natively sourced from Punjab and Haryana. Famous for its highly complex wavy grain structure and high density. Naturally resistant to decay and dry wood termites.
              </p>
              <ul className={styles.properties}>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Heavy wood with rich patterns</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> High warp-resistance</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Classic walnut/honey stains</li>
              </ul>
            </div>

            {/* Teak */}
            <div className={styles.materialCard}>
              <h3 className={styles.woodType}>Teak Wood</h3>
              <p className={styles.materialDesc}>
                The ultimate furniture timber. Naturally high in silica and wood oils, teak has unparalleled resistance to moisture, humidity, and insects. Beautiful golden-brown color when polished.
              </p>
              <ul className={styles.properties}>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Waterproof oil structures</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Ideal for damp environments</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Satin golden glow finish</li>
              </ul>
            </div>

            {/* Mango */}
            <div className={styles.materialCard}>
              <h3 className={styles.woodType}>Mango Wood</h3>
              <p className={styles.materialDesc}>
                An eco-friendly wood choice sourced only after the trees complete their commercial fruiting lifespan. Soft golden-brown color that absorbs white-wash and colored polishes beautifully.
              </p>
              <ul className={styles.properties}>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Highly sustainable sourcing</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Beautiful unique color shades</li>
                <li className={styles.propItem}><span className={styles.bullet}>✔</span> Lightweight and versatile</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className={styles.quoteSection}>
        <div className={styles.quoteContainer}>
          <div className={styles.quoteMark}>“</div>
          <p className={styles.quoteText}>
            Every home deserves furniture that is as unique as the people who live in it. We don't build boxes; we craft stories in wood.
          </p>
          <h4 className={styles.quoteAuthor}>Aarnik Jangir</h4>
          <span className={styles.quoteTitle}>Founder, Aarnik Living</span>
        </div>
      </section>
    </div>
  );
}

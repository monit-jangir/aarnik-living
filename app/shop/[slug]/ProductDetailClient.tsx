'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { Product, products } from '../../data/products';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  // Config states
  const [selectedMaterial, setSelectedMaterial] = useState(
    product.customizationOptions?.materials?.[0] || product.wood
  );
  const [selectedFinish, setSelectedFinish] = useState(
    product.customizationOptions?.finishes?.[0] || product.finish
  );
  const [selectedFabric, setSelectedFabric] = useState(
    product.customizationOptions?.fabrics?.[0] || 'Default Fabric'
  );
  const [selectedSize, setSelectedSize] = useState(
    product.customizationOptions?.sizes?.[0] || `${product.dimensions.width}x${product.dimensions.depth}x${product.dimensions.height} cm`
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'care' | 'reviews'>('desc');
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [addedToCart, setAddedToCart] = useState(false);

  // Finishes visual mapping
  const finishColors: { [key: string]: string } = {
    'Natural Finish': '#D2B48C',
    'Natural Honey Finish': '#E4A853',
    'Honey Finish': '#E4A853',
    'Teak Natural Finish': '#C29B67',
    'Teak finish': '#C29B67',
    'Walnut Finish': '#5C3D2E',
    'Mahogany Finish': '#422419',
    'White Wash Finish': '#ECE9E4',
    'Ebonized Black': '#1A1A1A',
  };

  // Fabrics visual mapping
  const fabricColors: { [key: string]: string } = {
    'Cream Linen': '#F5F2EB',
    'Beige Cotton': '#EEDC82',
    'Royal Velvet Sage': '#5F8575',
    'Sage Velvet': '#5F8575',
    'Charcoal Cotton': '#36454F',
    'Charcoal Linen': '#36454F',
    'Slate Grey Chenille': '#708090',
    'Olive Green Velvet': '#3B5323',
    'Teal Velvet': '#008080',
    'Cream Cotton': '#FAF9F6',
    'Blush Pink Velvet': '#DEA5A4',
    'Rust Velvet': '#B7410E',
    'Cream Bouclé': '#ECE5DB',
  };

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 4000);
  };

  // Related products filters (same category or room)
  const relatedProducts = products
    .filter(p => (p.category === product.category || p.room === product.room) && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles.page}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link href="/" className={styles.breadcrumbLink}>Home</Link>
        <span>/</span>
        <Link href="/shop" className={styles.breadcrumbLink}>Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className={styles.breadcrumbLink} style={{ textTransform: 'capitalize' }}>
          {product.category}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>{product.name}</span>
      </div>

      {/* Main Layout Grid */}
      <div className={styles.mainLayout}>
        {/* Left Column: Image Gallery */}
        <div className={styles.galleryContainer}>
          <div className={styles.mainImageWrapper}>
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={styles.mainImage}
              priority
            />
          </div>
          
          {/* Thumbnails list */}
          <div className={styles.thumbnailsRow}>
            {/* Thumbnail 1: Main */}
            <div
              className={`${styles.thumbnail} ${mainImage === product.images[0] ? styles.thumbnailActive : ''}`}
              onClick={() => setMainImage(product.images[0])}
            >
              <Image src={product.images[0]} alt="Front View" fill sizes="80px" />
            </div>

            {/* Simulated angles for demo */}
            <div
              className={`${styles.thumbnail} ${mainImage === 'angle-2' ? styles.thumbnailActive : ''}`}
              onClick={() => setMainImage(product.images[0])} // For demo keep same image path
            >
              <Image
                src={product.images[0]}
                alt="Detail View"
                fill
                sizes="80px"
                style={{ filter: 'brightness(1.05) contrast(0.95)' }}
              />
            </div>
            
            <div
              className={`${styles.thumbnail} ${mainImage === 'angle-3' ? styles.thumbnailActive : ''}`}
              onClick={() => setMainImage(product.images[0])} // For demo
            >
              <Image
                src={product.images[0]}
                alt="Scale View"
                fill
                sizes="80px"
                style={{ filter: 'brightness(0.95) contrast(1.05)' }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Configuration & Buy details */}
        <div className={styles.details}>
          {product.badge && <span className={styles.badge}>{product.badge}</span>}
          <h1 className={styles.title}>{product.name}</h1>

          {/* Rating */}
          <div className={styles.ratingRow}>
            <span className={styles.stars}>
              {'★'.repeat(Math.floor(product.rating))}
              {product.rating % 1 !== 0 ? '½' : ''}
            </span>
            <span className={styles.reviewsCount}>
              {product.rating} ({product.reviewCount} customer reviews)
            </span>
          </div>

          {/* Price Container */}
          <div className={styles.priceContainer}>
            <div className={styles.priceRow}>
              <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <>
                  <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <span className={styles.discount}>
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>
            {product.emiStarting && (
              <span className={styles.emiNote}>
                No-Cost EMI from <strong>₹{product.emiStarting.toLocaleString('en-IN')}/month</strong>. Standard EMI options available.
              </span>
            )}
          </div>

          <p className={styles.shortDescription}>{product.shortDescription}</p>

          {/* Configuration Form */}
          {product.customizable && product.customizationOptions && (
            <div style={{ marginBottom: '2rem' }}>
              {/* Wood Type Selector */}
              {product.customizationOptions.materials && (
                <div className={styles.configSection}>
                  <h3 className={styles.configLabel}>Timber / Wood Type</h3>
                  <select
                    className={styles.select}
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    aria-label="Select wood type"
                    id="select-wood-type"
                  >
                    {product.customizationOptions.materials.map(mat => (
                      <option key={mat} value={mat}>{mat}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Polish Finish Selector */}
              {product.customizationOptions.finishes && (
                <div className={styles.configSection}>
                  <h3 className={styles.configLabel}>Wood Polish Finish: <span style={{ fontWeight: 'normal', textTransform: 'none' }}>{selectedFinish}</span></h3>
                  <div className={styles.swatchGrid}>
                    {product.customizationOptions.finishes.map(fin => {
                      const colorHex = finishColors[fin] || '#D2B48C';
                      return (
                        <button
                          key={fin}
                          className={`${styles.swatchButton} ${selectedFinish === fin ? styles.swatchActive : ''}`}
                          style={{ backgroundColor: colorHex }}
                          title={fin}
                          onClick={() => setSelectedFinish(fin)}
                          aria-label={`Select ${fin} polish`}
                          id={`btn-finish-${fin.replace(/\s+/g, '-').toLowerCase()}`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Fabric Selectors if Upholstered */}
              {product.customizationOptions.fabrics && (
                <div className={styles.configSection}>
                  <h3 className={styles.configLabel}>Fabric Option: <span style={{ fontWeight: 'normal', textTransform: 'none' }}>{selectedFabric}</span></h3>
                  <div className={styles.fabricGrid}>
                    {product.customizationOptions.fabrics.map(fab => {
                      const circleColor = fabricColors[fab] || '#FFF';
                      return (
                        <div
                          key={fab}
                          className={`${styles.fabricCard} ${selectedFabric === fab ? styles.fabricCardActive : ''}`}
                          onClick={() => setSelectedFabric(fab)}
                          id={`card-fabric-${fab.replace(/\s+/g, '-').toLowerCase()}`}
                        >
                          <div className={styles.fabricColorCircle} style={{ backgroundColor: circleColor }}></div>
                          <div className={styles.fabricName}>{fab}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sizes Dropdown */}
              {product.customizationOptions.sizes && (
                <div className={styles.configSection}>
                  <h3 className={styles.configLabel}>Dimensions / Size</h3>
                  <select
                    className={styles.select}
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    aria-label="Select size"
                    id="select-product-size"
                  >
                    {product.customizationOptions.sizes.map(sz => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Quantity + Buttons */}
          <div className={styles.purchaseRow}>
            <div className={styles.qtyContainer}>
              <button className={styles.qtyBtn} onClick={() => handleQtyChange(quantity - 1)} aria-label="Decrease quantity" id="btn-qty-dec">-</button>
              <span className={styles.qtyVal}>{quantity}</span>
              <button className={styles.qtyBtn} onClick={() => handleQtyChange(quantity + 1)} aria-label="Increase quantity" id="btn-qty-inc">+</button>
            </div>
            
            <button className={styles.addToCartBtn} onClick={handleAddToCart} id="btn-add-to-cart">
              Add To Cart
            </button>

            <button className={styles.wishlistActionBtn} aria-label="Add to wishlist" id="btn-pdp-wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>

          {addedToCart && (
            <div style={{ backgroundColor: 'var(--color-sage-light)', borderLeft: '4px solid var(--color-sage)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '2rem' }}>
              <p style={{ color: 'var(--color-forest)', fontWeight: 600, fontSize: '0.9rem' }}>
                ✓ {quantity} × {product.name} added to your cart!
              </p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <Link href="#" style={{ fontSize: '0.8rem', color: 'var(--color-walnut)', fontWeight: 600, textDecoration: 'underline' }}>View Cart</Link>
                <Link href="#" style={{ fontSize: '0.8rem', color: 'var(--color-walnut)', fontWeight: 600, textDecoration: 'underline' }}>Checkout Now</Link>
              </div>
            </div>
          )}

          {/* Delivery & Trust Badges */}
          <div className={styles.trustMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaIcon}>📦</span>
              <span>Estimated Delivery: <strong>{product.deliveryTime}</strong> (Handcrafted to order)</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaIcon}>🛡️</span>
              <span><strong>{product.warranty}</strong> against termites, borer, and joint failure</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaIcon}>🛠️</span>
              <span><strong>Free professional setup</strong> inside your room upon delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Layout */}
      <div className={styles.tabsContainer}>
        <div className={styles.tabsHeaders}>
          <button
            className={`${styles.tabHeader} ${activeTab === 'desc' ? styles.tabHeaderActive : ''}`}
            onClick={() => setActiveTab('desc')}
            id="tab-desc"
          >
            Description
          </button>
          <button
            className={`${styles.tabHeader} ${activeTab === 'specs' ? styles.tabHeaderActive : ''}`}
            onClick={() => setActiveTab('specs')}
            id="tab-specs"
          >
            Specifications
          </button>
          <button
            className={`${styles.tabHeader} ${activeTab === 'care' ? styles.tabHeaderActive : ''}`}
            onClick={() => setActiveTab('care')}
            id="tab-care"
          >
            Materials & Care
          </button>
          <button
            className={`${styles.tabHeader} ${activeTab === 'reviews' ? styles.tabHeaderActive : ''}`}
            onClick={() => setActiveTab('reviews')}
            id="tab-reviews"
          >
            Reviews ({product.reviewCount})
          </button>
        </div>

        <div className={styles.tabPanel}>
          {activeTab === 'desc' && (
            <div>
              <h2 className={styles.panelTitle}>The Story Behind The Design</h2>
              <p className={styles.panelContent} style={{ marginBottom: '1.5rem' }}>{product.description}</p>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem', fontFamily: 'var(--font-sans)' }}>Key Features:</h3>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {product.features.map((feat, i) => (
                  <li key={i} className={styles.panelContent}>{feat}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'specs' && (
            <div>
              <h2 className={styles.panelTitle}>Product Dimensions & Specs</h2>
              <table className={styles.specsTable}>
                <tbody>
                  <tr>
                    <td className={styles.specsLabel}>Width</td>
                    <td className={styles.specsValue}>{product.dimensions.width} {product.dimensions.unit}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Depth</td>
                    <td className={styles.specsValue}>{product.dimensions.depth} {product.dimensions.unit}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Height</td>
                    <td className={styles.specsValue}>{product.dimensions.height} {product.dimensions.unit}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Primary Material</td>
                    <td className={styles.specsValue}>{product.material}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Timber Wood type</td>
                    <td className={styles.specsValue}>{product.wood}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Standard Polish</td>
                    <td className={styles.specsValue}>{product.finish}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Product Weight</td>
                    <td className={styles.specsValue}>{product.weight} kg</td>
                  </tr>
                  {product.seatingCapacity && (
                    <tr>
                      <td className={styles.specsLabel}>Seating Capacity</td>
                      <td className={styles.specsValue}>{product.seatingCapacity} Seater</td>
                    </tr>
                  )}
                  {product.storage !== undefined && (
                    <tr>
                      <td className={styles.specsLabel}>Built-in Storage</td>
                      <td className={styles.specsValue}>{product.storage ? 'Yes (Hydraulic Gas-Lift)' : 'No'}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'care' && (
            <div>
              <h2 className={styles.panelTitle}>Sourcing and Wood Care</h2>
              <p className={styles.panelContent} style={{ marginBottom: '1rem' }}>
                Our timber is sourced only from government-authorized wood vendors in Rajasthan and Punjab. The wood is seasoned for 45 days in drying kilns to reduce moisture content below 8-12%, preventing warping or joint cracking during season changes.
              </p>
              <p className={styles.panelContent} style={{ fontWeight: 600, color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                Maintenance Instructions:
              </p>
              <ul style={{ listStyle: 'circle', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li className={styles.panelContent}>Dust regularly with a dry, clean lint-free cotton cloth.</li>
                <li className={styles.panelContent}>Avoid direct chemical cleansers; use a slightly damp cloth if needed and wipe dry immediately.</li>
                <li className={styles.panelContent}>Do not expose solid wood products to direct sunlight or continuous moisture.</li>
                <li className={styles.panelContent}>Use coasters or felt pads under hot cups or cold condensation glasses.</li>
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className={styles.reviewsList}>
              <h2 className={styles.panelTitle}>Verified Customer Reviews</h2>
              
              {/* Review 1 */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewMeta}>
                  <span className={styles.reviewerName}>Meenakshi Iyer</span>
                  <span className={styles.reviewDate}>12 Apr 2026</span>
                </div>
                <div className={styles.reviewStars}>★★★★★</div>
                <p className={styles.reviewText}>
                  "Absolutely stunning piece. The wood grain is beautiful and the cream linen fabric is extremely high quality. It feels sturdy and premium. Highly recommend Aarnik Living!"
                </p>
              </div>

              {/* Review 2 */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewMeta}>
                  <span className={styles.reviewerName}>Vikram Malhotra</span>
                  <span className={styles.reviewDate}>03 Mar 2026</span>
                </div>
                <div className={styles.reviewStars}>★★★★★</div>
                <p className={styles.reviewText}>
                  "The hydraulic storage lift mechanism is smooth and easy. Real solid wood frame, no particle board or MDF used in structural parts. Setup took 30 mins by their professionals."
                </p>
              </div>

              {/* Review 3 */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewMeta}>
                  <span className={styles.reviewerName}>Pallavi Sharma</span>
                  <span className={styles.reviewDate}>18 Jan 2026</span>
                </div>
                <div className={styles.reviewStars}>★★★★☆</div>
                <p className={styles.reviewText}>
                  "The accent chair looks exactly as pictured. Beautiful sage velvet color. Delivery took 25 days which is slightly long, but worth the wait for custom handcrafted furniture."
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Complete the Look Section */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>Complete the Look</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(rel => (
              <div key={rel.id} className={styles.relatedCard}>
                <div className={styles.relatedImgWrapper}>
                  <Image
                    src={rel.images[0]}
                    alt={rel.name}
                    className={styles.relatedImg}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className={styles.relatedInfo}>
                  <h3 className={styles.relatedName}>
                    <Link href={`/shop/${rel.slug}`}>{rel.name}</Link>
                  </h3>
                  <span className={styles.relatedPrice}>₹{rel.price.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

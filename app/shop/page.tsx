'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './page.module.css';
import { products, Product } from '../data/products';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State Filters
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedWoods, setSelectedWoods] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Sync initial state with URL params
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const roomParam = searchParams.get('room');
    
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    } else if (roomParam) {
      // Find category categories matching the room for helper filters
      const matchingCats = products
        .filter(p => p.room.toLowerCase() === roomParam.toLowerCase())
        .map(p => p.category);
      setSelectedCategories(Array.from(new Set(matchingCats)));
    } else {
      setSelectedCategories([]);
    }

    const woodParam = searchParams.get('wood');
    if (woodParam) {
      setSelectedWoods([woodParam]);
    } else {
      setSelectedWoods([]);
    }
  }, [searchParams]);

  // Categories helper list
  const categoriesList = [
    { label: 'Sofas & Seating', value: 'sofas' },
    { label: 'Beds & Bedroom', value: 'beds' },
    { label: 'Dining & Kitchen', value: 'dining' },
    { label: 'Tables & Storage', value: 'tables' },
    { label: 'Accent Chairs', value: 'chairs' }
  ];

  // Wood types helper list
  const woodList = [
    { label: 'Sheesham Wood', value: 'Sheesham Wood' },
    { label: 'Teak Wood', value: 'Teak Wood' },
    { label: 'Mango Wood', value: 'Mango Wood' },
    { label: 'Walnut Wood', value: 'Walnut Wood' }
  ];

  // Price ranges helper list
  const priceRanges = [
    { label: 'Under ₹20,000', value: 'under-20k' },
    { label: '₹20,000 - ₹40,000', value: '20k-40k' },
    { label: '₹40,000 - ₹70,000', value: '40k-70k' },
    { label: 'Above ₹70,000', value: 'above-70k' }
  ];

  // Toggle handlers
  const handleCategoryToggle = (value: string) => {
    setSelectedCategories(prev =>
      prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
    );
  };

  const handleWoodToggle = (value: string) => {
    setSelectedWoods(prev =>
      prev.includes(value) ? prev.filter(w => w !== value) : [...prev, value]
    );
  };

  const handlePriceToggle = (value: string) => {
    setSelectedPriceRanges(prev =>
      prev.includes(value) ? prev.filter(p => p !== value) : [...prev, value]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedWoods([]);
    setSelectedPriceRanges([]);
    setSortBy('featured');
    router.push('/shop');
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter(product => {
    // 1. Category Filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }

    // 2. Wood/Material Filter
    if (selectedWoods.length > 0 && !selectedWoods.some(w => product.wood.includes(w))) {
      return false;
    }

    // 3. Price Filter
    if (selectedPriceRanges.length > 0) {
      const match = selectedPriceRanges.some(range => {
        if (range === 'under-20k' && product.price < 20000) return true;
        if (range === '20k-40k' && product.price >= 20000 && product.price <= 40000) return true;
        if (range === '40k-70k' && product.price >= 40000 && product.price <= 70000) return true;
        if (range === 'above-70k' && product.price > 70000) return true;
        return false;
      });
      if (!match) return false;
    }

    // Room parameter filter directly from URL if set
    const roomParam = searchParams.get('room');
    if (roomParam && product.room.toLowerCase() !== roomParam.toLowerCase()) {
      return false;
    }

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Default or 'featured'
    return 0; 
  });

  return (
    <div className={styles.page}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link href="/" className={styles.breadcrumbLink}>Home</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>Shop</span>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Our Collection</h1>
        <p className={styles.subtitle}>
          Explore heirloom-quality solid wood furniture handcrafted to order by master artisans in Sikar.
        </p>
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.count}>
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            className={styles.filterToggleBtn}
            onClick={() => setIsFilterDrawerOpen(true)}
            id="btn-filter-toggle"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            Filters
          </button>

          <div className={styles.sortSelector}>
            <span style={{ fontSize: '0.85rem', color: '#666' }}>Sort by:</span>
            <select
              className={styles.select}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              id="select-sort"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Sidebar Filters (Desktop) */}
        <aside className={styles.sidebar}>
          {/* Category Filter */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Category</h3>
            <ul className={styles.filterList}>
              {categoriesList.map(cat => (
                <li key={cat.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`desktop-cat-${cat.value}`}
                    className={styles.checkboxInput}
                    checked={selectedCategories.includes(cat.value)}
                    onChange={() => handleCategoryToggle(cat.value)}
                  />
                  <label htmlFor={`desktop-cat-${cat.value}`} className={styles.checkboxLabel}>
                    {cat.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Wood Filter */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Wood Type</h3>
            <ul className={styles.filterList}>
              {woodList.map(wood => (
                <li key={wood.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`desktop-wood-${wood.value}`}
                    className={styles.checkboxInput}
                    checked={selectedWoods.includes(wood.value)}
                    onChange={() => handleWoodToggle(wood.value)}
                  />
                  <label htmlFor={`desktop-wood-${wood.value}`} className={styles.checkboxLabel}>
                    {wood.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Filter */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Price Range</h3>
            <ul className={styles.filterList}>
              {priceRanges.map(range => (
                <li key={range.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`desktop-price-${range.value}`}
                    className={styles.checkboxInput}
                    checked={selectedPriceRanges.includes(range.value)}
                    onChange={() => handlePriceToggle(range.value)}
                  />
                  <label htmlFor={`desktop-price-${range.value}`} className={styles.checkboxLabel}>
                    {range.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Clear Button */}
          {(selectedCategories.length > 0 || selectedWoods.length > 0 || selectedPriceRanges.length > 0) && (
            <button
              className={styles.clearFiltersBtn}
              onClick={handleClearFilters}
              style={{ width: '100%' }}
              id="btn-clear-filters"
            >
              Clear All Filters
            </button>
          )}
        </aside>

        {/* Product Grid Container */}
        <div className={styles.gridContainer}>
          {sortedProducts.length === 0 ? (
            <div className={styles.emptyState}>
              <h3 className={styles.emptyTitle}>No Products Found</h3>
              <p className={styles.emptyText}>We couldn't find any products matching your specific filters.</p>
              <button className={styles.clearFiltersBtn} onClick={handleClearFilters} id="btn-empty-clear">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {sortedProducts.map(product => (
                <Link key={product.id} href={`/shop/${product.slug}`} className={styles.productCard}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className={styles.image}
                      priority={product.id === 'p1' || product.id === 'p2'}
                    />
                    {product.badge && <span className={styles.badge}>{product.badge}</span>}
                  </div>

                  <div className={styles.productInfo}>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
                      {product.originalPrice && (
                        <span className={styles.originalPrice}>
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      <div className={`${styles.mobileFilterDrawer} ${isFilterDrawerOpen ? styles.mobileFilterDrawerOpen : ''}`}>
        <div className={styles.drawerBackdrop} onClick={() => setIsFilterDrawerOpen(false)}></div>
        <div className={styles.drawerContainer}>
          <div className={styles.drawerHeader}>
            <h2 className={styles.drawerTitle}>Filter Products</h2>
            <button
              className={styles.drawerCloseBtn}
              onClick={() => setIsFilterDrawerOpen(false)}
              aria-label="Close filters"
              id="btn-close-filters"
            >
              ✕
            </button>
          </div>

          {/* Drawer Categories */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Category</h3>
            <ul className={styles.filterList}>
              {categoriesList.map(cat => (
                <li key={cat.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`mobile-cat-${cat.value}`}
                    className={styles.checkboxInput}
                    checked={selectedCategories.includes(cat.value)}
                    onChange={() => handleCategoryToggle(cat.value)}
                  />
                  <label htmlFor={`mobile-cat-${cat.value}`} className={styles.checkboxLabel}>
                    {cat.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Drawer Wood */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Wood Type</h3>
            <ul className={styles.filterList}>
              {woodList.map(wood => (
                <li key={wood.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`mobile-wood-${wood.value}`}
                    className={styles.checkboxInput}
                    checked={selectedWoods.includes(wood.value)}
                    onChange={() => handleWoodToggle(wood.value)}
                  />
                  <label htmlFor={`mobile-wood-${wood.value}`} className={styles.checkboxLabel}>
                    {wood.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Drawer Price */}
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Price Range</h3>
            <ul className={styles.filterList}>
              {priceRanges.map(range => (
                <li key={range.value} className={styles.filterItem}>
                  <input
                    type="checkbox"
                    id={`mobile-price-${range.value}`}
                    className={styles.checkboxInput}
                    checked={selectedPriceRanges.includes(range.value)}
                    onChange={() => handlePriceToggle(range.value)}
                  />
                  <label htmlFor={`mobile-price-${range.value}`} className={styles.checkboxLabel}>
                    {range.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <button
            className={styles.applyFiltersBtn}
            onClick={() => setIsFilterDrawerOpen(false)}
            id="btn-apply-filters"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>Loading Shop Collection...</div>}>
      <ShopContent />
    </Suspense>
  );
}

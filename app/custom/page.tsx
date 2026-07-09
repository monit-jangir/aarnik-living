'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

const categories = [
  { id: 'Living', label: 'Living', image: '/images/cliparts/living.png' },
  { id: 'Bedroom', label: 'Bedroom', image: '/images/cliparts/bedroom.png' },
  { id: 'Dining', label: 'Dining', image: '/images/cliparts/dining.png' },
  { id: 'Outdoor', label: 'Outdoor', image: '/images/cliparts/outdoor.png' },
  { id: 'Study', label: 'Study', image: '/images/cliparts/study.png' },
  { id: 'Other', label: 'Other / Custom', isSvg: true }
];

export default function CustomFurniture() {
  // Multi-step form states
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  // Form inputs data
  const [formData, setFormData] = useState({
    furnitureType: '',
    otherFurnitureType: '',
    stylePreference: '',
    width: '',
    depth: '',
    specialRequirements: '',
    woodType: '',
    finishPreference: '',
    fabricPreference: '',
    budgetRange: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    city: '',
    contactMethod: 'WhatsApp',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  // FAQ accordion active state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectOption = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'furnitureType') {
      setShowValidationErrors(false);
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation for Step 1
    if (currentStep === 1) {
      if (!formData.furnitureType) {
        setShowValidationErrors(true);
        return;
      }
      if (formData.furnitureType === 'Other' && !formData.otherFurnitureType.trim()) {
        setShowValidationErrors(true);
        return;
      }
    }
    
    setShowValidationErrors(false);
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setCurrentStep(1);
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => (prev === index ? null : index));
  };

  const faqs = [
    {
      q: 'How does the custom furniture design process work?',
      a: 'It starts with you sharing your vision via our online form. Next, our design expert schedules a brief phone call within 24 hours to clarify details. We then create a detailed 3D digital model (render) of your furniture. Once you approve the design and make the advance payment, our master craftsmen in Sikar handcraft the piece, sending weekly photo updates on progress. Finally, we deliver and install it in your room.'
    },
    {
      q: 'What type of wood do you use for custom furniture?',
      a: 'We work exclusively with high-quality solid woods: seasoned Indian Rosewood (Sheesham), premium Teak wood, and sustainable Mango wood. We do not use MDF, particle board, or thin veneers for structural components.'
    },
    {
      q: 'How long does it take to manufacture and deliver custom orders?',
      a: 'Typically, it takes 3 to 5 weeks from the day you approve the final 3D design and place the order. The timeline can vary slightly depending on the complexity of the carvings or custom fabric requirements.'
    },
    {
      q: 'Is there a charge for the design consultation and 3D visualization?',
      a: 'No! The design consultation, dimension verification support, and 3D visualization are completely free of charge. You only pay for the furniture itself once you decide to proceed with the build.'
    },
    {
      q: 'What is your warranty policy for customized furniture?',
      a: 'All customized furniture pieces carry our comprehensive 10-Year structural warranty covering the integrity of the solid wood, joint failure, and wood splits. Cushions and upholstery fabrics carry a 3-year warranty.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image
          src="/images/craftsman-workshop.png"
          alt="Craftsman handcarving timber"
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Design Your Dream Furniture</h1>
          <p className={styles.heroSub}>
            From concept to creation — we bring your vision to life with premium solid wood and expert Sikar craftsmanship.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>The Customization Journey</h2>
          <p className={styles.sectionSub}>How we turn your concepts into finished masterworks.</p>
        </div>
        <div className={styles.stepsGrid}>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>01</div>
            <h3 className={styles.stepLabel}>Share Vision</h3>
            <p className={styles.stepDesc}>Submit requirements, dimensions, and styling inspiration images.</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>02</div>
            <h3 className={styles.stepLabel}>Free Consultation</h3>
            <p className={styles.stepDesc}>Our designer calls within 24 hours to align wood, fabrics, and layout details.</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>03</div>
            <h3 className={styles.stepLabel}>3D Visualization</h3>
            <p className={styles.stepDesc}>See high-definition 3D digital renders of your piece before crafting begins.</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>04</div>
            <h3 className={styles.stepLabel}>Artisan Crafting</h3>
            <p className={styles.stepDesc}>Generational Sikar woodworkers handcraft and polish your furniture.</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>05</div>
            <h3 className={styles.stepLabel}>White-Glove Setup</h3>
            <p className={styles.stepDesc}>Delivered directly to your room with professional on-site assembly.</p>
          </div>
        </div>
      </section>

      {/* Multi-Step Enquiry Form Section */}
      <section className={`${styles.section} ${styles.formSection}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Start Your Custom Build</h2>
          <p className={styles.sectionSub}>Tell us what you are looking for. No payment or commitment required.</p>
        </div>

        <div className={styles.formContainer}>
          {!formSubmitted ? (
            <>
              {/* Progress Bar */}
              <div className={styles.progressBarContainer}>
                <div
                  className={styles.progressBar}
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                ></div>
              </div>

              <form onSubmit={currentStep === totalSteps ? handleSubmit : handleNext}>
                {/* STEP 1: Furniture Type & Style */}
                {currentStep === 1 && (
                  <div>
                    <h3 className={styles.stepTitle}>Step 1: What are you looking to design?</h3>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Select Category</label>
                      <div className={styles.categoryGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
                        {categories.map(cat => (
                          <div
                            key={cat.id}
                            className={`${styles.categoryItem} ${formData.furnitureType === cat.id ? styles.categoryItemActive : ''}`}
                            onClick={() => handleSelectOption('furnitureType', cat.id)}
                            id={`option-cat-${cat.id.toLowerCase()}`}
                          >
                            <div className={styles.categoryIconContainer} style={{ width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                              {cat.isSvg ? (
                                <div className={styles.categorySvgWrapper} style={{ width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                  <svg viewBox="0 0 24 24" width={32} height={32} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={styles.categorySvg}>
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                  </svg>
                                </div>
                              ) : (
                                <Image
                                  src={cat.image || ''}
                                  alt={`${cat.label} illustration`}
                                  width={100}
                                  height={100}
                                  className={styles.categoryImage}
                                  style={{ objectFit: 'contain', maxWidth: '100%', maxHeight: '100%' }}
                                  priority
                                />
                              )}
                            </div>
                            <span className={styles.categoryLabel}>{cat.label}</span>
                          </div>
                        ))}
                      </div>
                      
                      {showValidationErrors && !formData.furnitureType && (
                        <p className={styles.validationError}>Please select a furniture category to continue.</p>
                      )}
                    </div>

                    {formData.furnitureType === 'Other' && (
                      <div className={styles.formGroup} style={{ marginTop: '2rem' }}>
                        <label className={styles.label} htmlFor="input-other-type">Please specify furniture type</label>
                        <input
                          type="text"
                          name="otherFurnitureType"
                          id="input-other-type"
                          placeholder="e.g. Wardrobe, Bookshelf, TV Unit..."
                          value={formData.otherFurnitureType}
                          onChange={handleInputChange}
                          className={styles.select}
                          required
                        />
                        {showValidationErrors && !formData.otherFurnitureType.trim() && (
                          <p className={styles.validationError}>Please specify the custom furniture type.</p>
                        )}
                      </div>
                    )}

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Design Style Preference</label>
                      <div className={styles.optionsGrid}>
                        {['Modern', 'Contemporary', 'Minimalist', 'Rustic / Traditional'].map(style => (
                          <div
                            key={style}
                            className={`${styles.optionCard} ${formData.stylePreference === style ? styles.optionCardActive : ''}`}
                            onClick={() => handleSelectOption('stylePreference', style)}
                            id={`option-style-${style.replace(/\s+/g, '-').toLowerCase()}`}
                          >
                            <div className={styles.optionIcon}>
                              {style === 'Modern' && '📐'}
                              {style === 'Contemporary' && '🛋️'}
                              {style === 'Minimalist' && '⚪'}
                              {style === 'Rustic / Traditional' && '🪵'}
                            </div>
                            <span className={styles.optionText}>{style}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Size & Space */}
                {currentStep === 2 && (
                  <div>
                    <h3 className={styles.stepTitle}>Step 2: Size & Space Dimensions</h3>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Approximate Space Available</label>
                      <div className={styles.inputGrid}>
                        <div>
                          <input
                            type="number"
                            name="width"
                            placeholder="Width (in cm)"
                            value={formData.width}
                            onChange={handleInputChange}
                            aria-label="Space width in centimeters"
                            id="input-space-width"
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            name="depth"
                            placeholder="Depth (in cm)"
                            value={formData.depth}
                            onChange={handleInputChange}
                            aria-label="Space depth in centimeters"
                            id="input-space-depth"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="txt-special-req">Special Design Requirements / Layout Notes</label>
                      <textarea
                        name="specialRequirements"
                        id="txt-special-req"
                        placeholder="Explain any details (e.g. need hydraulic drawers on right side, beige stain, child-safe rounded corners, fits standard queen mattress...)"
                        className={`${styles.select} ${styles.textarea}`}
                        value={formData.specialRequirements}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>
                  </div>
                )}

                {/* STEP 3: Materials & Finishes */}
                {currentStep === 3 && (
                  <div>
                    <h3 className={styles.stepTitle}>Step 3: Materials & Finishes</h3>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Timber preference</label>
                      <div className={styles.optionsGrid}>
                        {['Sheesham Wood', 'Teak Wood', 'Mango Wood', 'Help me Decide'].map(wood => (
                          <div
                            key={wood}
                            className={`${styles.optionCard} ${formData.woodType === wood ? styles.optionCardActive : ''}`}
                            onClick={() => handleSelectOption('woodType', wood)}
                            id={`option-wood-${wood.replace(/\s+/g, '-').toLowerCase()}`}
                          >
                            <span className={styles.optionText}>{wood}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="select-custom-finish">Polish Finish Preference</label>
                      <select
                        name="finishPreference"
                        id="select-custom-finish"
                        className={styles.select}
                        value={formData.finishPreference}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Polish Tone...</option>
                        <option value="Natural Wax">Natural Wax / Clear</option>
                        <option value="Walnut">Medium Walnut</option>
                        <option value="Honey">Honey Golden</option>
                        <option value="Ebonized Black">Ebonized Matte Black</option>
                        <option value="White Wash">White Wash / Distressed</option>
                        <option value="Not Sure">Open to suggestions</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 4: Budget & References */}
                {currentStep === 4 && (
                  <div>
                    <h3 className={styles.stepTitle}>Step 4: References & Budget</h3>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Upload Reference Images / Layout Drafts</label>
                      <div className={styles.uploadZone} id="btn-drag-drop-zone">
                        <div className={styles.uploadIcon}>⬆</div>
                        <p className={styles.uploadText}>Drag & drop sketch drafts, Pinterest pins or photo clearances here</p>
                        <span style={{ fontSize: '0.75rem', color: '#999', display: 'block', marginTop: '0.25rem' }}>Supports PNG, JPG (Max 5 files, up to 10MB each)</span>
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="select-custom-budget">Estimated Budget Range (INR)</label>
                      <select
                        name="budgetRange"
                        id="select-custom-budget"
                        className={styles.select}
                        value={formData.budgetRange}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Budget...</option>
                        <option value="₹15k - ₹30k">₹15,000 - ₹30,000</option>
                        <option value="₹30k - ₹50k">₹30,000 - ₹50,000</option>
                        <option value="₹50k - ₹1 Lakh">₹50,000 - ₹1,00,000</option>
                        <option value="₹1 Lakh - ₹2 Lakhs">₹1,00,000 - ₹2,00,000</option>
                        <option value="Above ₹2 Lakhs">Above ₹2,00,000</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="select-custom-timeline">Build Timeline</label>
                      <select
                        name="timeline"
                        id="select-custom-timeline"
                        className={styles.select}
                        value={formData.timeline}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Timeline...</option>
                        <option value="ASAP">As soon as possible (Urgent)</option>
                        <option value="4-6 weeks">Standard (4-6 weeks)</option>
                        <option value="2-3 months">Flexible (2-3 months)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 5: Contact Info */}
                {currentStep === 5 && (
                  <div>
                    <h3 className={styles.stepTitle}>Step 5: How should our designer reach you?</h3>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="input-custom-name">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        id="input-custom-name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="input-custom-email">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        id="input-custom-email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="input-custom-phone">WhatsApp / Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        id="input-custom-phone"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="input-custom-city">Delivery City</label>
                      <input
                        type="text"
                        name="city"
                        id="input-custom-city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="select-contact-method">Preferred Contact Method</label>
                      <select
                        name="contactMethod"
                        id="select-contact-method"
                        className={styles.select}
                        value={formData.contactMethod}
                        onChange={handleInputChange}
                      >
                        <option value="WhatsApp">WhatsApp Message</option>
                        <option value="Call">Direct Phone Call</option>
                        <option value="Email">Email</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Buttons Row */}
                <div className={styles.btnRow}>
                  {currentStep > 1 && (
                    <button
                      type="button"
                      className={styles.btnBack}
                      onClick={handleBack}
                      id="btn-form-back"
                    >
                      Back
                    </button>
                  )}
                  
                  {currentStep < totalSteps ? (
                    <button type="submit" className={styles.btnNext} id="btn-form-next">
                      Continue
                    </button>
                  ) : (
                    <button type="submit" className={styles.btnNext} id="btn-form-submit">
                      Submit Design Request
                    </button>
                  )}
                </div>
              </form>
            </>
          ) : (
            <div className={styles.successCard}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Request Submitted!</h3>
              <p className={styles.successText} style={{ marginBottom: '1.5rem' }}>
                Thank you, <strong>{formData.name}</strong>. We have received your customization details for a <strong>{formData.furnitureType === 'Other' ? formData.otherFurnitureType : formData.furnitureType}</strong>.
              </p>
              <p className={styles.successText}>
                Our lead design consultant will review your specifications and contact you on <strong>{formData.phone}</strong> via <strong>{formData.contactMethod}</strong> within the next 24 business hours to share initial layout concepts.
              </p>
              <button
                className={styles.btnBack}
                style={{ marginTop: '2rem' }}
                onClick={() => setFormSubmitted(false)}
                id="btn-success-reset"
              >
                Submit Another Request
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Customization Options Showcase */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What Can You Customize?</h2>
          <p className={styles.sectionSub}>Every detail is tailored to coordinate with your home.</p>
        </div>
        <div className={styles.showcaseGrid}>
          <div className={styles.showcaseCard}>
            <div className={styles.showcaseIcon}>📐</div>
            <h3 className={styles.showcaseTitle}>Custom Dimensions</h3>
            <p className={styles.showcaseDesc}>Adjust length, width, depth, or height to fit your specific nook or stairway width.</p>
          </div>
          <div className={styles.showcaseCard}>
            <div className={styles.showcaseIcon}>🪵</div>
            <h3 className={styles.showcaseTitle}>Premium Timbers</h3>
            <p className={styles.showcaseDesc}>Choose seasoned solid Sheesham wood, premium Teak, or sustainable Mango wood.</p>
          </div>
          <div className={styles.showcaseCard}>
            <div className={styles.showcaseIcon}>🎨</div>
            <h3 className={styles.showcaseTitle}>8 Finish Tones</h3>
            <p className={styles.showcaseDesc}>From natural light wax finishes to deep dark mahogany and whitewashed textures.</p>
          </div>
          <div className={styles.showcaseCard}>
            <div className={styles.showcaseIcon}>🧵</div>
            <h3 className={styles.showcaseTitle}>Upholstery Fabrics</h3>
            <p className={styles.showcaseDesc}>80+ choices of premium cotton weaves, organic linens, and royal velvets.</p>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className={styles.section} style={{ backgroundColor: 'var(--color-off-white)' }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.sectionSub}>Everything you need to know about purchasing custom furniture online.</p>
        </div>
        
        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqHeader}
                onClick={() => toggleFaq(index)}
                aria-expanded={activeFaq === index}
                id={`btn-faq-header-${index}`}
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

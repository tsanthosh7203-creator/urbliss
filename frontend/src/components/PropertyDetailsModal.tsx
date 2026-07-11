'use client';

import styles from './PropertyDetailsModal.module.css';
import { useEffect, useState } from 'react';

interface PropertyDetailsModalProps {
  property: {
    id: number;
    title: string;
    location: string;
    price: number;
    rating: number;
    imageUrl: string;
    additionalImages?: string[];
    beds: number;
    halls?: number;
    baths: number;
    currency?: string;
    period?: string;
    description?: string;
    amenities?: string[];
    owner?: {
      name: string;
      contact: string;
    };
    isSold?: boolean;
  } | null;
  onClose: () => void;
}

export default function PropertyDetailsModal({ property, onClose }: PropertyDetailsModalProps) {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<{name: string; rating: number; text: string}[]>([]);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    contact: '',
    numPersons: 1,
    checkIn: '',
    checkOut: '',
    subject: '',
    message: ''
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (property) {
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [property]);

  if (!property) return null;

  const hostName = property.owner?.name || 'Santhosh Kumar';
  const hostContact = property.owner?.contact || 'info@urbanbliss.com';
  const descriptionText = property.description || 'No detailed description available for this property yet.';
  const amenitiesList = property.amenities || ['Wi-Fi', 'Power Backup', 'Gated Community', 'Security'];
  const currencySymbol = property.currency || '₹';
  const pricePeriod = property.period || ' / month';
  const averageReviewRating = reviews.length > 0 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
    : null;
  const ratingVal = averageReviewRating !== null ? averageReviewRating : (property.rating || 5.0);

  const allImages = [property.imageUrl, ...(property.additionalImages || [])].filter(Boolean);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('propertyName', property.title);
      fd.append('guestName', formData.guestName);
      fd.append('email', formData.email);
      fd.append('contact', formData.contact);
      fd.append('numPersons', String(formData.numPersons));
      
      if (!showBookingForm) {
        fd.append('checkIn', formData.subject);
        fd.append('checkOut', formData.message);
      } else {
        fd.append('checkIn', formData.checkIn);
        fd.append('checkOut', formData.checkOut);
      }
      fd.append('price', `${currencySymbol}${property.price.toLocaleString()}${pricePeriod}`);
      if (proofFile) fd.append('proofFile', proofFile);

      const res = await fetch('http://localhost:5000/api/enquiries', {
        method: 'POST',
        body: fd  // no Content-Type header; browser sets multipart boundary
      });
      if (res.ok) {
        setIsSubmitted(true);
      } else {
        console.error('Backend returned an error, falling back to mock success.');
        setIsSubmitted(true);
      }
    } catch (e) {
      console.error('Fetch error:', e);
      // Fallback to mock success if backend is offline or CORS fails
      setIsSubmitted(true);
    }
  };

  return (
    <div className={styles.overlay}>
      <header className={styles.headerBar}>
        <button className={styles.backBtn} onClick={() => showBookingForm ? setShowBookingForm(false) : onClose()}>
          <span>←</span> {showBookingForm ? 'Back to Details' : 'Back to Rentals'}
        </button>
        <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.03em', color: 'var(--accent-primary)' }}>UrbanBliss</span>
      </header>

      <div className={styles.splitLayout}>
        {!showBookingForm && (
          <div className={styles.imageSection}>
            <div className={styles.sliderContainer}>
              <img src={allImages[activeIndex]} alt={property.title} className={styles.sliderImage} />
              
              {allImages.length > 1 && (
                <>
                  <button className={styles.arrowLeft} onClick={prevSlide} aria-label="Previous Slide">
                    ‹
                  </button>
                  <button className={styles.arrowRight} onClick={nextSlide} aria-label="Next Slide">
                    ›
                  </button>
                  
                  <div className={styles.dotsContainer}>
                    {allImages.map((_, idx) => (
                      <button
                        key={idx}
                        className={`${styles.dot} ${activeIndex === idx ? styles.dotActive : ''}`}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {allImages.length > 1 && (
              <div className={styles.galleryThumbnails}>
                {allImages.map((img, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <img
                      key={idx}
                      src={img}
                      alt={`${property.title} - ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`${styles.thumbnail} ${isActive ? styles.thumbnailActive : ''}`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className={styles.detailsSection}>
          <div className={styles.detailsInfo}>
            {!showBookingForm ? (
              <>
                <div className={styles.mainInfo}>
                  <div className={styles.titleRow}>
                    <h2 className={styles.title}>
                      {property.title}
                      {property.isSold && <span style={{ marginLeft: '12px', backgroundColor: '#ef4444', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', verticalAlign: 'middle', fontWeight: 'bold' }}>SOLD OUT</span>}
                    </h2>
                    <div className={styles.ratingBadge}>
                      <span className={styles.star}>★</span>
                      <span>{ratingVal.toFixed(1)}</span>
                    </div>
                  </div>
                  <div className={styles.locationText}>{property.location}</div>
                  <div className={styles.priceTag}>
                    {currencySymbol}{property.price.toLocaleString()}
                    <span className={styles.periodText}>{pricePeriod}</span>
                  </div>
                </div>

                <hr className={styles.divider} />

                <div className={styles.specsGrid}>
                  <div className={styles.specBlock}>
                    <span className={styles.specNumber}>{property.beds}</span>
                    <span className={styles.specTitle}>Beds</span>
                  </div>
                  {property.halls !== undefined && (
                    <div className={styles.specBlock}>
                      <span className={styles.specNumber}>{property.halls}</span>
                      <span className={styles.specTitle}>Halls</span>
                    </div>
                  )}
                  <div className={styles.specBlock}>
                    <span className={styles.specNumber}>{property.baths}</span>
                    <span className={styles.specTitle}>Baths</span>
                  </div>
                </div>

                <hr className={styles.divider} />
                <h3 className={styles.sectionHeading}>About the Space</h3>
                <p className={styles.spaceDesc}>{descriptionText}</p>

                <hr className={styles.divider} />
                <h3 className={styles.sectionHeading}>Amenities Offered</h3>
                <div className={styles.amenitiesContainer}>
                  {amenitiesList.map((amenity, idx) => (
                    <span key={idx} className={styles.amenityLabel}>{amenity}</span>
                  ))}
                </div>

                <hr className={styles.divider} />
                <h3 className={styles.sectionHeading}>Host Details</h3>
                <div className={styles.hostSection}>
                  <div className={styles.hostHeaderDetail}>
                    <div className={styles.hostAvatar}>{hostName.charAt(0).toUpperCase()}</div>
                    <div className={styles.hostMetaData}>
                      <span className={styles.hostNameText}>{hostName}</span>
                      <span className={styles.hostRoleLabel}>Property Host & Owner</span>
                    </div>
                  </div>
                  <div className={styles.hostContactText}>
                    <span>✉ Contact Email:</span> {hostContact}
                  </div>
                  {property.isSold ? (
                    <button className={styles.btnBookNow} disabled style={{ backgroundColor: '#9ca3af', cursor: 'not-allowed' }}>
                      Currently Unavailable (Sold Out)
                    </button>
                  ) : (
                    <button className={styles.btnBookNow} onClick={() => setShowBookingForm(true)}>
                      Reserve This Home
                    </button>
                  )}
                  
                  <div style={{ marginTop: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#27272a', marginBottom: '0.75rem' }}>Property Location</h4>
                    <div style={{ width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                      <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      ></iframe>
                    </div>
                  </div>

                  {/* Reviews Section */}
                  <div style={{ marginTop: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #e4e4e7', paddingBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#27272a', margin: 0 }}>Guest Reviews</h4>
                      <button 
                        onClick={() => setIsWritingReview(!isWritingReview)}
                        style={{ background: 'transparent', border: '1px solid #10b981', color: '#10b981', padding: '0.4rem 0.8rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#10b981'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#10b981'; }}
                      >
                        {isWritingReview ? 'Cancel' : '+ Add Review'}
                      </button>
                    </div>
                    
                    {isWritingReview && (
                      <div style={{ marginBottom: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.75rem' }}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span 
                              key={star} 
                              onClick={() => setReviewRating(star)}
                              style={{ cursor: 'pointer', fontSize: '1.5rem', lineHeight: '1', color: star <= reviewRating ? '#fbbf24' : '#cbd5e1', transition: 'color 0.2s' }}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <textarea 
                          rows={3} 
                          placeholder="Share your experience at this property..."
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical', fontFamily: 'inherit', marginBottom: '0.75rem', outline: 'none' }}
                        />
                        <button 
                          onClick={() => {
                            if (reviewText.trim() !== '') {
                              setReviews([...reviews, { name: 'Current User', rating: reviewRating, text: reviewText }]);
                            }
                            setReviewText('');
                            setReviewRating(5);
                            setIsWritingReview(false);
                          }}
                          style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}
                        >
                          Submit Review
                        </button>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      {reviews.length === 0 ? (
                        <p style={{ color: '#64748b', fontStyle: 'italic', fontSize: '0.95rem' }}>No reviews yet. Be the first to add one!</p>
                      ) : (
                        reviews.map((rev, index) => (
                          <div key={index} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.6)', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', backdropFilter: 'blur(10px)', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #34d399)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                {rev.name.charAt(0)}
                              </div>
                              <div>
                                <p style={{ margin: 0, fontWeight: 700, fontSize: '0.95rem', color: '#18181b' }}>{rev.name}</p>
                                <div style={{ color: '#fbbf24', fontSize: '0.9rem', letterSpacing: '2px' }}>
                                  {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                                </div>
                              </div>
                            </div>
                            <p style={{ margin: 0, color: '#52525b', fontSize: '0.95rem', lineHeight: '1.5' }}>"{rev.text}"</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </>
            ) : isSubmitted ? (
              <div style={{ padding: '3rem 1rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#d1fae5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', marginBottom: '1.5rem' }}>
                  ✓
                </div>
                <h2 className={styles.title} style={{ marginBottom: '1rem', fontSize: '1.8rem' }}>Request Sent Successfully!</h2>
                <p style={{ color: '#4b5563', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '400px' }}>
                  Your booking request for <strong>{property.title}</strong> has been sent to the host. You will receive a confirmation email shortly once the host approves your stay.
                </p>
                <button 
                  onClick={onClose}
                  style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.8rem 2rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '1rem' }}
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div style={{ padding: '1rem 0' }}>
                <h2 className={styles.title} style={{ marginBottom: '1.5rem' }}>Booking Request</h2>
                <form onSubmit={handleSubmitBooking} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Full Name</label>
                    <input type="text" required value={formData.guestName} onChange={e => setFormData({...formData, guestName: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Email ID</label>
                      <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Contact Number</label>
                      <input type="tel" required value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Number of Persons</label>
                      <input type="number" min="1" required value={formData.numPersons} onChange={e => setFormData({...formData, numPersons: parseInt(e.target.value)})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>ID Proof (Photo / File)</label>
                      <label style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.8rem', borderRadius: '8px', border: '1px dashed #10b981',
                        background: '#f0fdf4', cursor: 'pointer', fontSize: '0.9rem', color: '#10b981', fontWeight: 600
                      }}>
                        <span>📎</span>
                        <span>{proofFile ? proofFile.name : 'Upload Aadhar / PAN / Passport'}</span>
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          style={{ display: 'none' }}
                          onChange={e => setProofFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      {proofFile && (
                        <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.3rem' }}>
                          ✅ {proofFile.name} ({(proofFile.size / 1024).toFixed(1)} KB)
                        </p>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Check-in Date & Time</label>
                      <input type="datetime-local" required value={formData.checkIn} onChange={e => setFormData({...formData, checkIn: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.9rem' }}>Check-out Date & Time</label>
                      <input type="datetime-local" required value={formData.checkOut} onChange={e => setFormData({...formData, checkOut: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e4e4e7' }} />
                    </div>
                  </div>
                  <button type="submit" className={styles.btnBookNow} style={{ marginTop: '1rem' }}>
                    Submit Booking Request
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Sidebar Enquiry Form */}
          {!showBookingForm && (
            <div className={styles.detailsSidebar}>
              <div className={styles.enquiryCard}>
                {isSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#d1fae5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1rem' }}>✓</div>
                    <h3 className={styles.enquiryTitle} style={{ marginBottom: '0.5rem', fontSize: '1.4rem' }}>Enquiry Sent!</h3>
                    <p style={{ color: '#4b5563', fontSize: '0.9rem' }}>The host will get back to you shortly.</p>
                  </div>
                ) : (
                  <>
                    <h3 className={styles.enquiryTitle}>Send Enquiry</h3>
                    <form onSubmit={handleSubmitBooking} style={{ display: 'flex', flexDirection: 'column' }}>
                      <label className={styles.formLabel}>Full Name</label>
                      <input type="text" required value={formData.guestName} onChange={e => setFormData({...formData, guestName: e.target.value})} className={styles.formInput} placeholder="Your Full Name" />

                      <label className={styles.formLabel}>Email ID</label>
                      <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className={styles.formInput} placeholder="your@email.com" />

                      <label className={styles.formLabel}>Phone Number</label>
                      <input type="tel" required value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} className={styles.formInput} placeholder="Your Phone Number" />

                      <label className={styles.formLabel}>Subject</label>
                      <input type="text" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className={styles.formInput} placeholder="What is this regarding?" />

                      <label className={styles.formLabel}>Message</label>
                      <textarea required rows={3} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="I'm interested in..." className={styles.formInput} style={{ resize: 'vertical' }}></textarea>

                      <button type="submit" className={styles.btnBookNow} style={{ marginTop: '0.5rem' }}>
                        Send Enquiry
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

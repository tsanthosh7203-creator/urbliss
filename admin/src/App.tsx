import { useState, useEffect } from 'react';
import appStyles from './App.module.css';
import loginStyles from './Login.module.css';

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  rating: number;
  imageUrl: string;
  additionalImages?: string[];
  beds: number;
  halls: number;
  baths: number;
  currency: string;
  period: string;
  description: string;
  amenities: string[];
  owner: {
    name: string;
    contact: string;
  };
  isSold?: boolean;
}

interface Enquiry {
  id: number;
  propertyName: string;
  guestName: string;
  email: string;
  contact: string;
  numPersons: number;
  checkIn: string;
  checkOut: string;
  proof: string;
  dates: string;
  status: string;
  price: string;
}

interface StatsSummary {
  totalRentals: number;
  averagePrice: number;
  averageRating: number;
  uniqueLocations: number;
}


interface Activity {
  id: number;
  type: string;
  message: string;
  time: string;
}

export default function App() {
  // Auth state
  const [isAuth, setIsAuth] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'dashboard' | 'rentals' | 'bookings' | 'enquiries' | 'settings'>('dashboard');
  const [stats, setStats] = useState<StatsSummary | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [rentals, setRentals] = useState<Property[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState('All');
  
  // Email Reply state
  const [replyingEnquiryId, setReplyingEnquiryId] = useState<number | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  
  // Loading & Action states
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ message: string; isError: boolean } | null>(null);
  const [liveTime, setLiveTime] = useState<string>('');

  // Filtering states for rentals view
  const [filterPlace, setFilterPlace] = useState('All');
  const [filterMinPrice, setFilterMinPrice] = useState('');
  const [filterMaxPrice, setFilterMaxPrice] = useState('');

  const filteredRentals = rentals.filter((item) => {
    if (filterPlace !== 'All' && !item.location.toLowerCase().includes(filterPlace.toLowerCase())) {
      return false;
    }
    if (filterMinPrice && item.price < Number(filterMinPrice)) {
      return false;
    }
    if (filterMaxPrice && item.price > Number(filterMaxPrice)) {
      return false;
    }
    return true;
  });

  // Form states for new property
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [beds, setBeds] = useState('2');
  const [halls, setHalls] = useState('1');
  const [baths, setBaths] = useState('1');
  const [description, setDescription] = useState('');
  const [amenitiesInput, setAmenitiesInput] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerContact, setOwnerContact] = useState('');
  
  // Base64 file states
  const [mainImageBase64, setMainImageBase64] = useState<string>('');
  const [mainImageName, setMainImageName] = useState<string>('Click to upload main image file');
  const [additionalImagesBase64, setAdditionalImagesBase64] = useState<string[]>([]);

  // Check sessionStorage auth on load
  useEffect(() => {
    const token = sessionStorage.getItem('admin_token');
    if (token === 'true') {
      setIsAuth(true);
    }
  }, []);

  // Update live clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveTime(now.toLocaleString());
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch dashboard, rental, and enquiry data when authenticated
  const fetchData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Stats & Activity
      const statsRes = await fetch('/api/dashboard/stats');
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.summary);
        setActivities(statsData.recentActivity || []);
      }

      // 2. Fetch Rentals
      const rentalsRes = await fetch('/api/rentals?all=true');
      if (rentalsRes.ok) {
        const rentalsData = await rentalsRes.json();
        setRentals(rentalsData);
      }

      // 3. Fetch Enquiries
      const enquiriesRes = await fetch('/api/enquiries');
      if (enquiriesRes.ok) {
        const enquiriesData = await enquiriesRes.json();
        setEnquiries(enquiriesData);
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
      showToast('Error loading server data. Please ensure the backend is running.', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuth) {
      fetchData();
    }
  }, [isAuth]);

  const showToast = (message: string, isError = false) => {
    setToast({ message, isError });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Submit Login Form
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setLoginError('');

    // Check credentials
    if (username === 'admin' && password === 'urbanbliss@123') {
      sessionStorage.setItem('admin_token', 'true');
      setIsAuth(true);
      setIsAuthenticating(false);
    } else {
      setLoginError('❌ Invalid username or password.');
      setIsAuthenticating(false);
    }
  };

  // Logout Handler
  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    sessionStorage.removeItem('admin_token');
    setIsAuth(false);
    setUsername('');
    setPassword('');
  };

  // Delete a property listing
  const handleDeleteRental = async (id: number) => {
    if (!confirm('Are you sure you want to delete this property listing?')) return;

    try {
      const res = await fetch(`/api/rentals/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Property listing deleted successfully.');
        fetchData();
      } else {
        const data = await res.json();
        showToast(data.message || 'Failed to delete listing.', true);
      }
    } catch (err) {
      showToast('Error connecting to server.', true);
    }
  };

  // Toggle Sold Status
  const handleToggleSoldStatus = async (item: Property) => {
    try {
      const newStatus = !item.isSold;
      const res = await fetch(`/api/rentals/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isSold: newStatus }),
      });
      if (res.ok) {
        showToast(`Property marked as ${newStatus ? 'Sold' : 'Available'}.`);
        fetchData();
      } else {
        showToast('Failed to update status.', true);
      }
    } catch (err) {
      showToast('Error connecting to server.', true);
    }
  };

  // Accept/Reject Enquiry status
  const handleUpdateEnquiryStatus = async (id: number, status: 'Approved' | 'Rejected') => {
    try {
      const res = await fetch(`/api/enquiries/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        showToast(`Enquiry ${status.toLowerCase()} successfully.`);
        fetchData();
      } else {
        showToast('Failed to update enquiry status.', true);
      }
    } catch (err) {
      showToast('Error connecting to server.', true);
    }
  };

  const handleSendReply = async (enq: Enquiry) => {
    if (!replyMessage.trim()) {
      showToast('Please enter a message to send.', true);
      return;
    }
    
    try {
      const res = await fetch(`/api/enquiries/${enq.id}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: replyMessage })
      });
      
      if (res.ok) {
        const data = await res.json();
        if (data.testUrl) {
          showToast(`Test email generated! Opening in a new tab...`);
          window.open(data.testUrl, '_blank');
        } else {
          showToast(`Reply sent successfully to ${enq.email}.`);
        }
        setReplyingEnquiryId(null);
        setReplyMessage('');
      } else {
        const errData = await res.json();
        showToast(`Failed to send email: ${errData.message}`, true);
      }
    } catch (err) {
      showToast('Error connecting to server to send email.', true);
    }
  };

  // Convert files to base64
  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMainImageName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setMainImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAdditionalImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAdditionalImagesBase64(prev => [...prev, reader.result as string]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveAdditionalImage = (index: number) => {
    setAdditionalImagesBase64(prev => prev.filter((_, i) => i !== index));
  };

  // Add new property listing
  const handleAddPropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !price || !description || !mainImageBase64) {
      showToast('Please fill in all required fields and upload a main photo.', true);
      return;
    }

    const amenities = amenitiesInput
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    const payload = {
      title,
      location,
      price: Number(price),
      beds: Number(beds),
      halls: Number(halls),
      baths: Number(baths),
      description,
      amenities,
      imageUrl: mainImageBase64,
      additionalImages: additionalImagesBase64,
      ownerName: ownerName || 'UrbanBliss Admin',
      ownerContact: ownerContact || 'admin@urbanbliss.com',
      rating: 5.0,
      currency: '₹',
      period: ' / month'
    };

    try {
      const res = await fetch('/api/rentals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast('New property listing added successfully.');
        setIsAddModalOpen(false);
        resetForm();
        fetchData();
      } else {
        const data = await res.json();
        showToast(data.message || 'Failed to add property listing.', true);
      }
    } catch (err) {
      showToast('Error connecting to server.', true);
    }
  };

  const resetForm = () => {
    setTitle('');
    setLocation('');
    setPrice('');
    setBeds('2');
    setHalls('1');
    setBaths('1');
    setDescription('');
    setAmenitiesInput('');
    setOwnerName('');
    setOwnerContact('');
    setMainImageBase64('');
    setMainImageName('Click to upload main image file');
    setAdditionalImagesBase64([]);
    setEditingPropertyId(null);
  };

  const handleOpenEditModal = (property: Property) => {
    setEditingPropertyId(property.id);
    setTitle(property.title);
    setLocation(property.location);
    setPrice(property.price.toString());
    setBeds(property.beds.toString());
    setHalls(property.halls.toString());
    setBaths(property.baths.toString());
    setDescription(property.description);
    setAmenitiesInput(property.amenities ? property.amenities.join(', ') : '');
    setOwnerName(property.owner?.name || '');
    setOwnerContact(property.owner?.contact || '');
    setMainImageBase64(property.imageUrl);
    setMainImageName('Existing Property Image');
    setAdditionalImagesBase64(property.additionalImages || []);
    setIsEditModalOpen(true);
  };

  const handleEditPropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPropertyId) return;

    if (!title || !location || !price || !description || !mainImageBase64) {
      showToast('Please fill in all required fields and upload a main photo.', true);
      return;
    }

    const amenities = amenitiesInput
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    const payload = {
      title,
      location,
      price: Number(price),
      beds: Number(beds),
      halls: Number(halls),
      baths: Number(baths),
      description,
      amenities,
      imageUrl: mainImageBase64,
      additionalImages: additionalImagesBase64,
      owner: {
        name: ownerName || 'UrbanBliss Admin',
        contact: ownerContact || 'admin@urbanbliss.com',
      }
    };

    try {
      const res = await fetch(`/api/rentals/${editingPropertyId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast('Property listing updated successfully.');
        setIsEditModalOpen(false);
        resetForm();
        fetchData();
      } else {
        const data = await res.json();
        showToast(data.message || 'Failed to update property listing.', true);
      }
    } catch (err) {
      showToast('Error connecting to server.', true);
    }
  };

  // Render Admin Login Page if not authenticated
  if (!isAuth) {
    return (
      <div className={loginStyles.loginContainer}>
        <div className={loginStyles.loginCard}>
          <div style={{ marginBottom: '1.5rem' }}>
            <a href="http://localhost:3000" style={{ textDecoration: 'none' }}>
              <span className="text-gradient" style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                UrbanBliss
              </span>
            </a>
            <div style={{ fontSize: '0.75rem', color: '#0369a1', fontWeight: 800, textTransform: 'uppercase', marginTop: '0.2rem', letterSpacing: '0.05em' }}>
              Admin Standalone Portal
            </div>
          </div>

          <h1 className={loginStyles.title}>Admin Control Center</h1>
          <p className={loginStyles.subtitle}>Please authenticate to access dashboard settings.</p>

          {loginError && <div className={loginStyles.errorMsg}>{loginError}</div>}

          <form onSubmit={handleLoginSubmit}>
            <div className={loginStyles.formGroup}>
              <label className={loginStyles.label} htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                required
                className={loginStyles.input}
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isAuthenticating}
              />
            </div>

            <div className={loginStyles.formGroup}>
              <label className={loginStyles.label} htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                required
                className={loginStyles.input}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isAuthenticating}
              />
            </div>

            <button type="submit" className={loginStyles.submitBtn} disabled={isAuthenticating}>
              {isAuthenticating ? '🔒 Authenticating...' : '🔑 Sign In to Control Center'}
            </button>
          </form>

          <div className={loginStyles.footerLink}>
            Not an admin?{' '}
            <a href="http://localhost:3000" className={loginStyles.link}>
              Return to Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Render Admin Dashboard Layout
  return (
    <div className={appStyles.adminContainer}>
      {/* Toast Notification */}
      {toast && (
        <div className={`${appStyles.toast} ${toast.isError ? appStyles.toastError : ''}`}>
          <span>{toast.isError ? '❌' : '✨'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Vertical Left Sidebar */}
      <aside className={appStyles.sidebar}>
        <div className={appStyles.logoContainer}>
          <span className={appStyles.logoText}>UrbanBliss</span>
          <span className={appStyles.logoBadge}>Admin</span>
        </div>
        <ul className={appStyles.sidebarMenu}>
          <li>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`${appStyles.menuItem} ${activeTab === 'dashboard' ? appStyles.menuItemActive : ''}`}
            >
              <span>📊</span> Dashboard
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('rentals')}
              className={`${appStyles.menuItem} ${activeTab === 'rentals' ? appStyles.menuItemActive : ''}`}
            >
              <span>🏠</span> Rentals
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`${appStyles.menuItem} ${activeTab === 'bookings' ? appStyles.menuItemActive : ''}`}
            >
              <span>📅</span> Booking History
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('enquiries')}
              className={`${appStyles.menuItem} ${activeTab === 'enquiries' ? appStyles.menuItemActive : ''}`}
            >
              <span>📩</span> Enquiry
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('settings')}
              className={`${appStyles.menuItem} ${activeTab === 'settings' ? appStyles.menuItemActive : ''}`}
            >
              <span>⚙️</span> Settings
            </button>
          </li>
        </ul>
        <div className={appStyles.logoutContainer}>
          <button onClick={handleLogout} className={appStyles.logoutBtn}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className={appStyles.mainContent}>
        <header className={appStyles.headerBar}>
          <span className={appStyles.pageTitle}>
            {activeTab === 'dashboard' && 'Dashboard Overview'}
            {activeTab === 'rentals' && 'Manage Property Listings'}
            {activeTab === 'bookings' && 'Booking History'}
            {activeTab === 'enquiries' && 'Manage Customer Enquiries'}
            {activeTab === 'settings' && 'System Settings'}
          </span>
          <span className={appStyles.liveTime}>{liveTime || '-'}</span>
        </header>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: '#71717a' }}>
            🔄 Loading dashboard panel data...
          </div>
        ) : (
          <div className={appStyles.contentView}>
            
            {/* 1. DASHBOARD VIEW */}
            {activeTab === 'dashboard' && (
              <>
                <section className={appStyles.statsRibbon}>
                  <div className={appStyles.statCard}>
                    <span className={appStyles.statTitle}>Total Listings</span>
                    <span className={appStyles.statValue}>{stats?.totalRentals ?? 0}</span>
                  </div>
                  <div className={appStyles.statCard}>
                    <span className={appStyles.statTitle}>Average Price</span>
                    <span className={appStyles.statValue}>₹{(stats?.averagePrice ?? 0).toLocaleString()}</span>
                  </div>
                  <div className={appStyles.statCard}>
                    <span className={appStyles.statTitle}>Average Rating</span>
                    <span className={appStyles.statValue}>⭐ {stats?.averageRating ?? 0}</span>
                  </div>
                  <div className={appStyles.statCard}>
                    <span className={appStyles.statTitle}>Active Cities</span>
                    <span className={appStyles.statValue}>{stats?.uniqueLocations ?? 0}</span>
                  </div>
                </section>

                <div className={appStyles.dashboardGrid}>
                  {/* Revenue Graph panel */}
                  <div className={appStyles.panel}>
                    <h2 className={appStyles.panelTitle}>Revenue & Bookings Trend (H1)</h2>
                    <div className={appStyles.chartContainer}>
                      <svg className={appStyles.chartSvg} viewBox="0 0 600 250" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0"/>
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        <line className={appStyles.chartGrid} x1="50" y1="30" x2="570" y2="30"/>
                        <line className={appStyles.chartGrid} x1="50" y1="80" x2="570" y2="80"/>
                        <line className={appStyles.chartGrid} x1="50" y1="130" x2="570" y2="130"/>
                        <line className={appStyles.chartGrid} x1="50" y1="180" x2="570" y2="180"/>
                        
                        {/* Area fill */}
                        <path className={appStyles.chartArea} d="M 50,180 Q 150,160 250,130 T 450,85 T 570,55 L 570,180 L 50,180 Z" />
                        
                        {/* Line */}
                        <path className={appStyles.chartLine} d="M 50,180 Q 150,160 250,130 T 450,85 T 570,55" />
                        
                        {/* Points */}
                        <circle className={appStyles.chartPoint} cx="50" cy="180" r="5"/>
                        <circle className={appStyles.chartPoint} cx="154" cy="164" r="5"/>
                        <circle className={appStyles.chartPoint} cx="258" cy="130" r="5"/>
                        <circle className={appStyles.chartPoint} cx="362" cy="137" r="5"/>
                        <circle className={appStyles.chartPoint} cx="466" cy="98" r="5"/>
                        <circle className={appStyles.chartPoint} cx="570" cy="55" r="5"/>

                        {/* Axis labels */}
                        <text className={appStyles.chartLabel} x="50" y="210" textAnchor="middle">Jan</text>
                        <text className={appStyles.chartLabel} x="154" y="210" textAnchor="middle">Feb</text>
                        <text className={appStyles.chartLabel} x="258" y="210" textAnchor="middle">Mar</text>
                        <text className={appStyles.chartLabel} x="362" y="210" textAnchor="middle">Apr</text>
                        <text className={appStyles.chartLabel} x="466" y="210" textAnchor="middle">May</text>
                        <text className={appStyles.chartLabel} x="570" y="210" textAnchor="middle">Jun</text>
                      </svg>
                    </div>
                  </div>

                  {/* Recent Activity panel */}
                  <div className={appStyles.panel}>
                    <h2 className={appStyles.panelTitle}>Recent Activities</h2>
                    <div className={appStyles.activityFeed}>
                      {activities.length === 0 ? (
                        <p style={{ color: '#71717a', textAlign: 'center' }}>No activities logged.</p>
                      ) : (
                        activities.map((act) => (
                          <div className={appStyles.activityItem} key={act.id}>
                            <div className={`${appStyles.activityIcon} ${act.type === 'BOOKING' ? appStyles.activityIconBooking : act.type === 'REVIEW' ? appStyles.activityIconReview : ''}`}>
                              {act.type === 'BOOKING' ? '💼' : act.type === 'REVIEW' ? '⭐' : '🏠'}
                            </div>
                            <div className={appStyles.activityDetails}>
                              <div className={appStyles.activityMsg}>{act.message}</div>
                              <div className={appStyles.activityTime}>{act.time}</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* 2. RENTALS VIEW */}
            {activeTab === 'rentals' && (
              <div className={appStyles.rentalsLayout}>
                <section className={appStyles.panel}>
                  <h2 className={appStyles.panelTitle}>
                    <span>Manage Property Listings</span>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginLeft: 'auto', marginRight: '1rem' }}>
                      <select 
                        value={filterPlace} 
                        onChange={(e) => setFilterPlace(e.target.value)}
                        style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.85rem', fontWeight: 600, background: 'rgba(255,255,255,0.9)' }}
                      >
                        <option value="All">All Places</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Kochi">Kochi</option>
                        <option value="Coimbatore">Coimbatore</option>
                        <option value="Palakkad">Palakkad</option>
                        <option value="Pollachi">Pollachi</option>
                        <option value="Tirupur">Tirupur</option>
                        <option value="Mumbai">Mumbai</option>
                      </select>

                      <input 
                        type="number" 
                        placeholder="Min ₹" 
                        value={filterMinPrice}
                        onChange={(e) => setFilterMinPrice(e.target.value)}
                        style={{ width: '95px', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.85rem', fontWeight: 600, background: 'rgba(255,255,255,0.9)' }}
                      />

                      <input 
                        type="number" 
                        placeholder="Max ₹" 
                        value={filterMaxPrice}
                        onChange={(e) => setFilterMaxPrice(e.target.value)}
                        style={{ width: '95px', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.85rem', fontWeight: 600, background: 'rgba(255,255,255,0.9)' }}
                      />
                    </div>

                    <button
                      className={`${appStyles.btn} ${appStyles.btnSubmit}`}
                      onClick={() => setIsAddModalOpen(true)}
                      style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                    >
                      Add Property List
                    </button>
                  </h2>
                  
                  <div className={appStyles.listingsContainer}>
                    {filteredRentals.length === 0 ? (
                      <p style={{ color: '#71717a', textAlign: 'center', gridColumn: '1/-1', padding: '3rem' }}>
                        No property listings match the filters.
                      </p>
                    ) : (
                      filteredRentals.map((item) => (
                        <div className={appStyles.listingItem} key={item.id}>
                          <img className={appStyles.listingImg} src={item.imageUrl} alt={item.title} />
                          <div className={appStyles.listingInfo}>
                            <div className={appStyles.listingHeader}>
                              <span className={appStyles.listingTitle}>
                                {item.title}
                                {item.isSold && <span style={{ marginLeft: '8px', backgroundColor: '#ef4444', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', verticalAlign: 'middle', fontWeight: 'bold' }}>SOLD</span>}
                              </span>
                              <span className={appStyles.listingRating}>★ {item.rating.toFixed(1)}</span>
                            </div>
                            <div className={appStyles.listingLocation}>📍 {item.location}</div>
                            <div className={appStyles.listingSpecs}>
                              🛏️ {item.beds} Beds &nbsp;•&nbsp; 🛋️ {item.halls} Halls &nbsp;•&nbsp; 🚿 {item.baths} Baths
                            </div>
                            <div className={appStyles.listingFooter}>
                              <span className={appStyles.listingPrice}>₹{item.price.toLocaleString()}{item.period}</span>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                  className={appStyles.btnEdit}
                                  onClick={() => handleToggleSoldStatus(item)}
                                  title={item.isSold ? "Mark as Available" : "Mark as Sold"}
                                  style={{ backgroundColor: item.isSold ? '#10b981' : '#f59e0b', color: 'white', border: 'none' }}
                                >
                                  {item.isSold ? 'Available' : 'Sold'}
                                </button>
                                <button
                                  className={appStyles.btnEdit}
                                  onClick={() => handleOpenEditModal(item)}
                                  title="Edit Listing"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 20h9"></path>
                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                                  </svg>
                                </button>
                                <button
                                  className={appStyles.btnDelete}
                                  onClick={() => handleDeleteRental(item.id)}
                                  title="Delete Listing"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    <line x1="10" y1="11" x2="10" y2="17"></line>
                                    <line x1="14" y1="11" x2="14" y2="17"></line>
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            )}

            {/* 3. BOOKINGS AND ENQUIRIES VIEW */}
            {(activeTab === 'bookings' || activeTab === 'enquiries') && (
              <div className={appStyles.panel}>
                <h2 className={appStyles.panelTitle}>{activeTab === 'bookings' ? 'Booking History' : 'Manage Customer Enquiries'}</h2>
                {activeTab === 'bookings' && (
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid #e4e4e7', paddingBottom: '0.5rem' }}>
                  {['All', 'Pending', 'Approved', 'Rejected'].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setEnquiryFilter(filter)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        cursor: 'pointer',
                        fontWeight: enquiryFilter === filter ? 600 : 400,
                        color: enquiryFilter === filter ? '#10b981' : '#71717a',
                        borderBottom: enquiryFilter === filter ? '2px solid #10b981' : '2px solid transparent',
                        marginBottom: '-0.5rem',
                        transition: 'all 0.2s'
                      }}
                    >
                      {filter}
                    </button>
                  ))}
                  </div>
                )}
                <div className={appStyles.activityFeed}>
                  {enquiries
                    .filter(enq => activeTab === 'bookings' ? (enq.checkIn && enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)) : (!enq.checkIn || !enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)))
                    .filter(enq => activeTab === 'enquiries' || enquiryFilter === 'All' || enq.status === enquiryFilter || (enquiryFilter === 'Pending' && (enq.status === 'Enquire' || enq.status === 'Pending'))).length === 0 ? (
                    <p style={{ color: '#71717a', textAlign: 'center', padding: '3rem' }}>
                      No {activeTab === 'bookings' ? 'booking requests' : 'customer enquiries'} found for the selected status.
                    </p>
                  ) : (
                    enquiries
                      .filter(enq => activeTab === 'bookings' ? (enq.checkIn && enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)) : (!enq.checkIn || !enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)))
                      .filter(enq => activeTab === 'enquiries' || enquiryFilter === 'All' || enq.status === enquiryFilter || (enquiryFilter === 'Pending' && (enq.status === 'Enquire' || enq.status === 'Pending'))).map((enq) => (
                      <div className={appStyles.activityItem} key={enq.id} style={{ alignItems: replyingEnquiryId === enq.id ? 'flex-start' : 'center' }}>
                        <div className={appStyles.activityIcon} style={{ background: '#f0f9ff', color: '#0369a1' }}>
                          📩
                        </div>
                        <div className={appStyles.activityDetails}>
                          <div className={appStyles.activityMsg}>
                            <strong>{enq.guestName}</strong> sent an enquiry for <strong>{enq.propertyName}</strong>
                          </div>
                          <div style={{ fontSize: '0.85rem', color: '#52525b', marginTop: '0.25rem' }}>
                            📧 {enq.email || 'N/A'} &nbsp;|&nbsp; 📞 {enq.contact || 'N/A'}
                            {(enq.checkIn && enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)) ? ` | 👥 ${enq.numPersons} Persons` : ''}
                          </div>
                          {(enq.checkIn && enq.checkIn.match(/^\d{4}-\d{2}-\d{2}/)) ? (
                            <div style={{ fontSize: '0.85rem', color: '#71717a', marginTop: '0.15rem' }}>
                              📅 Dates: {enq.dates}
                            </div>
                          ) : (
                            <div style={{ fontSize: '0.85rem', color: '#3f3f46', marginTop: '0.4rem', background: '#f4f4f5', padding: '0.5rem', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
                              <div style={{ fontWeight: 600, marginBottom: '0.2rem', color: '#18181b' }}>Subject: {enq.checkIn || 'No Subject'}</div>
                              <div style={{ whiteSpace: 'pre-wrap' }}>{enq.checkOut || 'No Message'}</div>
                            </div>
                          )}
                          {enq.proof && (
                            <div style={{ marginTop: '0.4rem', fontSize: '0.85rem' }}>
                              📎 ID Proof:{' '}
                              <a href={enq.proof} target="_blank" rel="noreferrer" className={appStyles.proofLink}>
                                View Document
                              </a>
                            </div>
                          )}
                        </div>
                        
                        {activeTab === 'bookings' ? (
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            {(enq.status === 'Enquire' || enq.status === 'Pending') ? (
                            <>
                              <button
                                className={appStyles.btnApprove}
                                onClick={() => handleUpdateEnquiryStatus(enq.id, 'Approved')}
                              >
                                Approve
                              </button>
                              <button
                                className={appStyles.btnReject}
                                onClick={() => handleUpdateEnquiryStatus(enq.id, 'Rejected')}
                              >
                                Reject
                              </button>
                            </>
                          ) : (
                            <span className={`${appStyles.enquiryStatusBadge} ${
                              enq.status === 'Approved' ? appStyles.enquiryStatusApproved : appStyles.enquiryStatusRejected
                            }`}>
                              {enq.status}
                            </span>
                          )}
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end', width: replyingEnquiryId === enq.id ? '400px' : 'auto' }}>
                            {replyingEnquiryId === enq.id ? (
                              <div style={{ width: '100%', marginTop: '0.5rem' }}>
                                <textarea
                                  placeholder={`Type your reply to ${enq.email}...`}
                                  value={replyMessage}
                                  onChange={(e) => setReplyMessage(e.target.value)}
                                  style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #d4d4d8', minHeight: '120px', fontSize: '0.95rem', resize: 'vertical', fontFamily: 'inherit' }}
                                />
                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
                                  <button
                                    className={appStyles.btnReject}
                                    style={{ background: '#f4f4f5', color: '#3f3f46', border: '1px solid #e4e4e7' }}
                                    onClick={() => {
                                      setReplyingEnquiryId(null);
                                      setReplyMessage('');
                                    }}
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    className={appStyles.btnApprove}
                                    style={{ background: '#3b82f6' }}
                                    onClick={() => handleSendReply(enq)}
                                  >
                                    Send Email
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => setReplyingEnquiryId(enq.id)}
                                className={appStyles.btnApprove}
                                style={{ background: '#3b82f6' }}
                              >
                                ✉️ Reply via Email
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 4. SETTINGS VIEW */}
            {activeTab === 'settings' && (
              <div className={appStyles.panel}>
                <h2 className={appStyles.panelTitle}>System Settings</h2>
                
                <form onSubmit={(e) => { e.preventDefault(); showToast('Settings saved successfully.'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
                  
                  {/* General Config */}
                  <div style={{ borderBottom: '1px solid #e4e4e7', paddingBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#18181b' }}>General Settings</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Site Name</label>
                        <input type="text" className={appStyles.input} defaultValue="UrbanBliss Premium Home Rentals" />
                      </div>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Support Email</label>
                        <input type="email" className={appStyles.input} defaultValue="support@urbanbliss.com" />
                      </div>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Contact Phone</label>
                        <input type="text" className={appStyles.input} defaultValue="+91 98765 43210" />
                      </div>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Currency Symbol</label>
                        <input type="text" className={appStyles.input} defaultValue="₹" />
                      </div>
                    </div>
                  </div>

                  {/* SMTP Config */}
                  <div style={{ borderBottom: '1px solid #e4e4e7', paddingBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#18181b' }}>SMTP Email Configuration</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>SMTP Host</label>
                        <input type="text" className={appStyles.input} defaultValue="smtp.gmail.com" />
                      </div>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>SMTP Port</label>
                        <input type="number" className={appStyles.input} defaultValue="587" />
                      </div>
                      <div className={appStyles.formGroup} style={{ gridColumn: 'span 2' }}>
                        <label className={appStyles.label}>SMTP Username / Email</label>
                        <input type="text" className={appStyles.input} defaultValue="gayuyoga8754@gmail.com" />
                      </div>
                    </div>
                  </div>

                  {/* Supabase Config */}
                  <div style={{ paddingBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#18181b' }}>Database Integration (Supabase)</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Supabase URL</label>
                        <input type="text" className={appStyles.input} defaultValue="https://YOUR_SUPABASE_PROJECT_URL.supabase.co" />
                      </div>
                      <div className={appStyles.formGroup}>
                        <label className={appStyles.label}>Supabase Anon Key</label>
                        <input type="password" className={appStyles.input} defaultValue="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockKeyContent..." />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className={`${appStyles.btn} ${appStyles.btnSubmit}`} style={{ alignSelf: 'flex-start', padding: '0.75rem 2rem' }}>
                    Save Settings
                  </button>
                </form>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Property Add Modal Block Overlay */}
      {isAddModalOpen && (
        <div className={appStyles.modalOverlay}>
          <div className={appStyles.modalContent}>
            <button className={appStyles.modalCloseBtn} onClick={() => { setIsAddModalOpen(false); resetForm(); }}>
              &times;
            </button>
            <h2 className={appStyles.panelTitle} style={{ borderBottom: '2px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
              Add Property Listing
            </h2>

            <form onSubmit={handleAddPropertySubmit}>
              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Property Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Skyline Heights Loft"
                  className={appStyles.input}
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Location (City, Country) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chennai, India"
                    className={appStyles.input}
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Price * (₹ / month)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 25000"
                    className={appStyles.input}
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Property Image (Upload Main Photo) *</label>
                <label className={appStyles.uploadPlaceholder}>
                  <span>➕</span>
                  <span>{mainImageName}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    style={{ display: 'none' }}
                    onChange={handleMainImageChange}
                  />
                </label>
                {mainImageBase64 && (
                  <div className={appStyles.imagePreviewContainer}>
                    <img className={appStyles.imagePreview} src={mainImageBase64} alt="Main Preview" />
                  </div>
                )}
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Additional Property Images</label>
                <div className={appStyles.additionalPreviews}>
                  {additionalImagesBase64.map((img, index) => (
                    <div className={appStyles.additionalPreviewItem} key={index}>
                      <img className={appStyles.additionalPreviewImg} src={img} alt={`Preview ${index}`} />
                      <button
                        type="button"
                        className={appStyles.btnRemovePhoto}
                        onClick={() => handleRemoveAdditionalImage(index)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                <label className={`${appStyles.uploadPlaceholder}`} style={{ width: 'auto', display: 'inline-flex' }}>
                  <span>➕ Add Photo</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    style={{ display: 'none' }}
                    onChange={handleAdditionalImageAdd}
                  />
                </label>
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Beds</label>
                  <input
                    type="number"
                    min="1"
                    className={appStyles.input}
                    value={beds}
                    onChange={e => setBeds(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Halls</label>
                  <input
                    type="number"
                    min="0"
                    className={appStyles.input}
                    value={halls}
                    onChange={e => setHalls(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Baths</label>
                  <input
                    type="number"
                    min="1"
                    className={appStyles.input}
                    value={baths}
                    onChange={e => setBaths(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Amenities (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Free Wi-Fi, Swimming Pool, Parking Space"
                  className={appStyles.input}
                  value={amenitiesInput}
                  onChange={e => setAmenitiesInput(e.target.value)}
                />
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Owner Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Kumar"
                    className={appStyles.input}
                    value={ownerName}
                    onChange={e => setOwnerName(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Owner Contact Email/Phone</label>
                  <input
                    type="text"
                    placeholder="e.g. ramesh@example.com"
                    className={appStyles.input}
                    value={ownerContact}
                    onChange={e => setOwnerContact(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Detailed Description *</label>
                <textarea
                  required
                  placeholder="Describe the property details, surroundings, and terms..."
                  className={appStyles.textarea}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className={`${appStyles.btn} ${appStyles.btnSubmit}`} style={{ width: '100%', marginTop: '1rem' }}>
                Create Listing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Property Edit Modal Block Overlay */}
      {isEditModalOpen && (
        <div className={appStyles.modalOverlay}>
          <div className={appStyles.modalContent}>
            <button className={appStyles.modalCloseBtn} onClick={() => { setIsEditModalOpen(false); resetForm(); }}>
              &times;
            </button>
            <h2 className={appStyles.panelTitle} style={{ borderBottom: '2px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
              Edit Property Listing
            </h2>

            <form onSubmit={handleEditPropertySubmit}>
              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Property Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Skyline Heights Loft"
                  className={appStyles.input}
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Location (City, Country) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chennai, India"
                    className={appStyles.input}
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Price * (₹ / month)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 25000"
                    className={appStyles.input}
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Property Image (Upload Main Photo) *</label>
                <label className={appStyles.uploadPlaceholder}>
                  <span>➕</span>
                  <span>{mainImageName}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    style={{ display: 'none' }}
                    onChange={handleMainImageChange}
                  />
                </label>
                {mainImageBase64 && (
                  <div className={appStyles.imagePreviewContainer}>
                    <img className={appStyles.imagePreview} src={mainImageBase64} alt="Main Preview" />
                  </div>
                )}
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Additional Property Images</label>
                <div className={appStyles.additionalPreviews}>
                  {additionalImagesBase64.map((img, index) => (
                    <div className={appStyles.additionalPreviewItem} key={index}>
                      <img className={appStyles.additionalPreviewImg} src={img} alt={`Preview ${index}`} />
                      <button
                        type="button"
                        className={appStyles.btnRemovePhoto}
                        onClick={() => handleRemoveAdditionalImage(index)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                <label className={`${appStyles.uploadPlaceholder}`} style={{ width: 'auto', display: 'inline-flex' }}>
                  <span>➕ Add Photo</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    style={{ display: 'none' }}
                    onChange={handleAdditionalImageAdd}
                  />
                </label>
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Beds</label>
                  <input
                    type="number"
                    min="1"
                    className={appStyles.input}
                    value={beds}
                    onChange={e => setBeds(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Halls</label>
                  <input
                    type="number"
                    min="0"
                    className={appStyles.input}
                    value={halls}
                    onChange={e => setHalls(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Baths</label>
                  <input
                    type="number"
                    min="1"
                    className={appStyles.input}
                    value={baths}
                    onChange={e => setBaths(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Amenities (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Free Wi-Fi, Swimming Pool, Parking Space"
                  className={appStyles.input}
                  value={amenitiesInput}
                  onChange={e => setAmenitiesInput(e.target.value)}
                />
              </div>

              <div className={appStyles.formRow}>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Owner Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Kumar"
                    className={appStyles.input}
                    value={ownerName}
                    onChange={e => setOwnerName(e.target.value)}
                  />
                </div>
                <div className={appStyles.formGroup}>
                  <label className={appStyles.label}>Owner Contact Email/Phone</label>
                  <input
                    type="text"
                    placeholder="e.g. ramesh@example.com"
                    className={appStyles.input}
                    value={ownerContact}
                    onChange={e => setOwnerContact(e.target.value)}
                  />
                </div>
              </div>

              <div className={appStyles.formGroup}>
                <label className={appStyles.label}>Detailed Description *</label>
                <textarea
                  required
                  placeholder="Describe the property details, surroundings, and terms..."
                  className={appStyles.textarea}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className={`${appStyles.btn} ${appStyles.btnSubmit}`} style={{ width: '100%', marginTop: '1rem' }}>
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

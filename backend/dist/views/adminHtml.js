"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminHtml = void 0;
exports.adminHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UrbanBliss - Admin Control Center</title>
  <style>
    :root {
      --background: #f4f4f5;
      --foreground: #18181b;
      --accent-primary: #10b981;
      --accent-secondary: #34d399;
      --card-bg: rgba(255, 255, 255, 0.85);
      --card-border: rgba(0, 0, 0, 0.08);
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --sidebar-width: 260px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-sans);
      background-color: var(--background);
      background-image: radial-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px);
      background-size: 24px 24px;
      color: var(--foreground);
      line-height: 1.5;
      display: flex;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Left Sidebar */
    .sidebar {
      width: var(--sidebar-width);
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(16px);
      border-right: 1px solid var(--card-border);
      height: 100vh;
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
      display: flex;
      flex-direction: column;
      padding: 2rem 1.5rem;
      box-shadow: 4px 0 25px rgba(0, 0, 0, 0.02);
    }

    .logo-container {
      margin-bottom: 3rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-text {
      font-size: 1.75rem;
      font-weight: 900;
      letter-spacing: -0.05em;
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: inline-block;
    }

    .logo-badge {
      background: #e0f2fe;
      color: #0369a1;
      font-weight: 800;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
      font-size: 0.7rem;
      text-transform: uppercase;
    }

    .sidebar-menu {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.85rem 1.25rem;
      color: #71717a;
      text-decoration: none;
      font-weight: 700;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .menu-item:hover {
      background: rgba(16, 185, 129, 0.08);
      color: var(--accent-primary);
    }

    .menu-item.active {
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      color: white;
      box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2);
    }

    /* Main Workspace */
    .main-content {
      margin-left: var(--sidebar-width);
      flex: 1;
      padding: 2.5rem 3rem;
      min-width: 0;
    }

    .header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      padding: 1.25rem 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
    }

    .page-title {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--foreground);
    }

    /* Content Views */
    .content-view {
      display: none;
      animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .content-view.active {
      display: block;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Stats Cards */
    .stats-ribbon {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      padding: 1.5rem;
      border-radius: 16px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
      display: flex;
      flex-direction: column;
    }

    .stat-title {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #71717a;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--foreground);
    }

    /* SVG Chart and Activity Grid */
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    @media (min-width: 1024px) {
      .dashboard-grid {
        grid-template-columns: 2fr 1fr;
      }
    }

    .panel {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
    }

    .panel-title {
      font-size: 1.25rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      color: var(--foreground);
      border-bottom: 2px solid rgba(0, 0, 0, 0.05);
      padding-bottom: 0.75rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* SVG Graph styling */
    .chart-container {
      width: 100%;
      height: 250px;
      margin-top: 1rem;
    }

    .chart-svg {
      width: 100%;
      height: 100%;
    }

    .chart-grid {
      stroke: rgba(0, 0, 0, 0.05);
      stroke-width: 1;
    }

    .chart-line {
      fill: none;
      stroke: var(--accent-primary);
      stroke-width: 3;
      stroke-linecap: round;
    }

    .chart-area {
      fill: url(#chart-gradient);
    }

    .chart-point {
      fill: var(--accent-primary);
      stroke: white;
      stroke-width: 2.5;
      cursor: pointer;
      transition: r 0.2s;
    }

    .chart-point:hover {
      r: 8;
    }

    .chart-label {
      font-size: 11px;
      fill: #71717a;
      font-weight: 600;
    }

    /* Activity Feed styling */
    .activity-feed {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .activity-item {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      padding-bottom: 1rem;
    }

    .activity-item:last-child {
      border: none;
      padding-bottom: 0;
    }

    .activity-icon {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: #e0f2fe;
      color: #0369a1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.85rem;
      flex-shrink: 0;
    }

    .activity-icon.booking {
      background: #dcfce7;
      color: #15803d;
    }

    .activity-icon.review {
      background: #fef9c3;
      color: #a16207;
    }

    .activity-details {
      flex: 1;
    }

    .activity-msg {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--foreground);
      margin-bottom: 0.2rem;
    }

    .activity-time {
      font-size: 0.8rem;
      color: #a1a1aa;
    }

    /* Rentals View full width layout */
    .rentals-layout {
      width: 100%;
    }

    /* Form Fields */
    .form-group {
      margin-bottom: 1.25rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    label {
      display: block;
      font-size: 0.85rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: #3f3f46;
    }

    input, textarea, select {
      width: 100%;
      padding: 0.75rem;
      border-radius: 8px;
      border: 1px solid rgba(0, 0, 0, 0.15);
      font-family: inherit;
      font-size: 0.95rem;
      background: rgba(255, 255, 255, 0.9);
      color: var(--foreground);
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
    }

    textarea {
      resize: vertical;
      min-height: 80px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s ease;
      border: none;
    }

    .btn-submit {
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      color: white;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
    }

    .btn-submit:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 15px rgba(16, 185, 129, 0.3);
    }

    /* Listings Card Grid */
    .listings-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 2rem;
      max-height: 680px;
      overflow-y: auto;
      padding-right: 0.5rem;
      padding-bottom: 1rem;
    }

    .listing-item {
      display: flex;
      flex-direction: column;
      background: rgba(255, 255, 255, 0.75);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 16px;
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
    }

    .listing-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 0.95);
    }

    .listing-img {
      width: 100%;
      height: 160px;
      object-fit: cover;
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }

    .listing-info {
      padding: 1.25rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .listing-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.25rem;
      gap: 0.5rem;
    }

    .listing-title {
      font-weight: 800;
      font-size: 1.15rem;
      color: var(--foreground);
      line-height: 1.2;
    }

    .listing-rating {
      font-size: 0.9rem;
      font-weight: 700;
      color: #f59e0b;
      display: flex;
      align-items: center;
      gap: 0.15rem;
      white-space: nowrap;
    }

    .listing-location {
      font-size: 0.85rem;
      color: #71717a;
      margin-bottom: 0.75rem;
    }

    .listing-specs {
      font-size: 0.8rem;
      font-weight: 600;
      color: #52525b;
      margin-bottom: 1rem;
      border-top: 1px dashed rgba(0, 0, 0, 0.08);
      padding-top: 0.75rem;
    }

    .listing-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      border-top: 1px solid rgba(0, 0, 0, 0.05);
      padding-top: 1rem;
      gap: 0.5rem;
    }

    .listing-price {
      font-weight: 800;
      color: var(--accent-primary);
      font-size: 1.05rem;
    }

    .btn-delete {
      background: #fecaca;
      color: #991b1b;
      font-weight: 700;
      border-radius: 8px;
      padding: 0.45rem 0.85rem;
      font-size: 0.8rem;
      border: none;
      cursor: pointer;
      transition: background-color 0.2s, transform 0.2s;
    }

    .btn-delete:hover {
      background: #fca5a5;
      transform: scale(1.05);
    }

    /* Descriptions / Details Tab */
    .description-layout {
      max-width: 850px;
      margin: 0 auto;
    }

    .selector-box {
      margin-bottom: 2rem;
      background: rgba(255, 255, 255, 0.5);
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid var(--card-border);
    }

    .preview-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-top: 1.5rem;
    }

    @media (min-width: 768px) {
      .preview-container {
        grid-template-columns: 250px 1fr;
      }
    }

    .property-inspect-img {
      width: 100%;
      height: 180px;
      border-radius: 12px;
      object-fit: cover;
      border: 1px solid rgba(0, 0, 0, 0.1);
    }

    .inspect-meta {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .inspect-title {
      font-size: 1.5rem;
      font-weight: 800;
    }

    .inspect-details-badge {
      display: inline-flex;
      gap: 0.5rem;
      margin-top: 0.25rem;
    }

    .badge-item {
      background: #f4f4f5;
      padding: 0.25rem 0.5rem;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    /* Toast Notification */
    .toast {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: #18181b;
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      z-index: 10000;
      transform: translateY(150%);
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      font-weight: 600;
    }

    .toast.show {
      transform: translateY(0);
    }

    .toast-success {
      border-left: 4px solid var(--accent-primary);
    }

    .toast-error {
      border-left: 4px solid #ef4444;
    }
  </style>
</head>
<body>
  
  <!-- Vertical Left Sidebar -->
  <aside class="sidebar">
    <div class="logo-container">
      <span class="logo-text">UrbanBliss</span>
      <span class="logo-badge">Admin</span>
    </div>
    <ul class="sidebar-menu">
      <li>
        <a class="menu-item active" onclick="switchView('dashboard')">
          <span>📊</span> Dashboard
        </a>
      </li>
      <li>
        <a class="menu-item" onclick="switchView('rentals')">
          <span>🏠</span> Rentals
        </a>
      </li>
      <li>
        <a class="menu-item" onclick="switchView('enquiries'); filterEnquiries('All')">
          <span>📩</span> Customer Request
        </a>
        <ul style="list-style: none; margin-left: 2.8rem; margin-top: 0.5rem; margin-bottom: 0.5rem; display: flex; flex-direction: column; gap: 0.6rem;">
          <li><a href="#" onclick="switchView('enquiries'); filterEnquiries('New Bookings')" style="color: #71717a; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#71717a'"><span style="width: 5px; height: 5px; background: #10b981; border-radius: 50%; display: inline-block; opacity: 0.8;"></span>New Bookings</a></li>
          <li><a href="#" onclick="switchView('enquiries'); filterEnquiries('Active Rentals')" style="color: #71717a; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#71717a'"><span style="width: 5px; height: 5px; background: #10b981; border-radius: 50%; display: inline-block; opacity: 0.8;"></span>Active Rentals</a></li>
          <li><a href="#" onclick="switchView('enquiries'); filterEnquiries('Pending Approvals')" style="color: #71717a; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#71717a'"><span style="width: 5px; height: 5px; background: #10b981; border-radius: 50%; display: inline-block; opacity: 0.8;"></span>Pending Approvals</a></li>
          <li><a href="#" onclick="switchView('enquiries'); filterEnquiries('Completed Rentals')" style="color: #71717a; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#71717a'"><span style="width: 5px; height: 5px; background: #10b981; border-radius: 50%; display: inline-block; opacity: 0.8;"></span>Completed Rentals</a></li>
          <li><a href="#" onclick="switchView('enquiries'); filterEnquiries('Cancelled Bookings')" style="color: #71717a; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='#71717a'"><span style="width: 5px; height: 5px; background: #10b981; border-radius: 50%; display: inline-block; opacity: 0.8;"></span>Cancelled Bookings</a></li>
        </ul>
      </li>
      <li>
        <a class="menu-item" onclick="switchView('payment')">
          <span>💳</span> Payment Detail
        </a>
      </li>
      <li>
        <a class="menu-item" onclick="switchView('reviews')">
          <span>⭐</span> Customer Reviews
        </a>
      </li>
    </ul>
    <form method="POST" action="/admin/logout" style="padding: 1rem 1.25rem; margin-top: auto; border-top: 1px solid rgba(0,0,0,0.06);">
      <button type="submit" style="width: 100%; padding: 0.65rem 1rem; background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2); color: #ef4444; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 0.85rem; font-family: inherit; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
        🚪 Logout
      </button>
    </form>
  </aside>

  <!-- Main Workspace -->
  <main class="main-content">
    <header class="header-bar">
      <span class="page-title" id="workspace-title">Dashboard Overview</span>
      <span style="font-weight: 600; color: #71717a;" id="live-time">-</span>
    </header>

    <!-- 1. DASHBOARD VIEW -->
    <div class="content-view active" id="view-dashboard">
      <section class="stats-ribbon">
        <div class="stat-card">
          <span class="stat-title">Total Listings</span>
          <span class="stat-value" id="stat-total">-</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Average Rental Price</span>
          <span class="stat-value" id="stat-price">-</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Average Rating</span>
          <span class="stat-value" id="stat-rating">-</span>
        </div>
        <div class="stat-card">
          <span class="stat-title">Active Cities</span>
          <span class="stat-value" id="stat-cities">-</span>
        </div>
      </section>

      <!-- Revenue Chart -->
      <div class="panel" style="margin-top:1.5rem;">
        <h2 class="panel-title">Monthly Revenue</h2>
        <svg viewBox="0 0 680 200" style="width:100%;height:200px;" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path id="chart-area-path" d="" fill="url(#areaGrad)"/>
          <path id="chart-line-path" d="" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle id="pt-0" cx="0" cy="0" r="4" fill="#10b981"/>
          <circle id="pt-1" cx="0" cy="0" r="4" fill="#10b981"/>
          <circle id="pt-2" cx="0" cy="0" r="4" fill="#10b981"/>
          <circle id="pt-3" cx="0" cy="0" r="4" fill="#10b981"/>
          <circle id="pt-4" cx="0" cy="0" r="4" fill="#10b981"/>
          <circle id="pt-5" cx="0" cy="0" r="4" fill="#10b981"/>
        </svg>
      </div>

      <!-- Recent Activity Feed -->
      <div class="panel" style="margin-top:1.5rem;">
        <h2 class="panel-title">Recent Activity</h2>
        <div id="activity-feed-container" style="display:flex;flex-direction:column;gap:0.75rem;padding:0.5rem 0;"></div>
      </div>
    </div>

    <!-- 2. RENTALS VIEW -->
    <div class="content-view" id="view-rentals">
      <div class="rentals-layout">
        <!-- Listings Manager -->
        <section class="panel">
          <h2 class="panel-title">
            <span>Manage Property Listings</span>
            <button class="btn btn-submit" onclick="openPropertyAddModal()" style="width: auto; padding: 0.5rem 1.25rem; font-size: 0.85rem; font-weight: bold; border-radius: 8px;">Add Property List</button>
          </h2>
          <div class="listings-container" id="listings-list">
            <p style="text-align: center; color: #71717a;">Loading listings...</p>
          </div>
        </section>
      </div>
    </div>

    <!-- 3. ENQUIRIES VIEW -->
    <div class="content-view" id="view-enquiries">
      <div class="panel">
        <h2 class="panel-title" id="enquiries-title">Manage Customer Requests</h2>
        <div class="activity-feed" id="enquiries-list">
          <p style="text-align: center; color: #71717a;">Loading enquiries...</p>
        </div>
      </div>
    </div>

    <!-- PAYMENT VIEW -->
    <div class="content-view" id="view-payment">
      <div class="panel">
        <h2 class="panel-title">Payment Details</h2>
        <div class="activity-feed">
          <p style="text-align: center; color: #71717a;">No payment transactions found.</p>
        </div>
      </div>
    </div>

    <!-- 4. REVIEWS VIEW -->
    <div class="content-view" id="view-reviews">
      <div class="panel">
        <h2 class="panel-title">Customer Reviews</h2>
        <div class="activity-feed" id="reviews-list">
          <p style="text-align: center; color: #71717a;">No customer reviews yet.</p>
        </div>
      </div>
    </div>
  </main>

  <!-- Property Add Modal Block (Separate editing block overlay) -->
  <div class="modal-overlay" id="property-add-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 10000; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
    <div class="panel" style="max-width: 600px; width: 95%; max-height: 90vh; overflow-y: auto; background: white; border-radius: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.3); position: relative; border: 1px solid var(--card-border);">
      <button onclick="closePropertyAddModal()" style="position: absolute; top: 1.25rem; right: 1.25rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #71717a; font-weight: bold;">&times;</button>
      <h2 class="panel-title" style="margin-bottom: 1.5rem; border-bottom: 2px solid rgba(0,0,0,0.05); padding-bottom: 0.5rem;">Add Property Listing</h2>
      
      <form id="add-listing-form">
        <div class="form-group">
          <label for="title">Property Title *</label>
          <input type="text" id="title" required placeholder="e.g. Skyline Heights Loft">
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="location">Location (City, Country) *</label>
            <input type="text" id="location" required placeholder="e.g. Chennai, India">
          </div>
          <div class="form-group">
            <label for="price">Price * (₹ / month)</label>
            <input type="number" id="price" required placeholder="e.g. 25000">
          </div>
        </div>

        <div class="form-group">
          <label for="imageUrl">Property Image (Upload Main Photo - JPG, JPEG, PNG, WEBP) *</label>
          <label style="display: flex; align-items: center; gap: 0.6rem; padding: 0.75rem 1rem; border-radius: 8px; border: 2px dashed #10b981; background: rgba(16,185,129,0.05); cursor: pointer; color: #10b981; font-weight: 600;">
            <span>➕</span>
            <span id="add-image-filename">Click to upload main image file</span>
            <input type="file" id="imageFile" accept=".jpg,.jpeg,.png,.webp" style="display:none" onchange="handleAddImagePreview(this)">
          </label>
          <div id="add-image-preview-container" style="display: none; margin-top: 1rem; text-align: center;">
            <img id="add-image-preview" style="max-height: 150px; border-radius: 8px; border: 1px solid var(--card-border);" src="" alt="Selected Preview">
          </div>
        </div>

        <div class="form-group">
          <label>Additional Property Images (JPG, JPEG, PNG, WEBP)</label>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem;" id="add-additional-previews"></div>
          <label style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 8px; border: 2px dashed #10b981; background: rgba(16,185,129,0.05); cursor: pointer; color: #10b981; font-weight: 600; font-size: 0.85rem; width: auto;">
            <span>➕</span> Add Photo
            <input type="file" id="add-additional-upload" accept=".jpg,.jpeg,.png,.webp" style="display:none" onchange="handleAddAdditionalPhoto(this)">
          </label>
        </div>


        <div class="form-row">
          <div class="form-group">
            <label for="beds">Beds</label>
            <input type="number" id="beds" value="2" min="1">
          </div>
          <div class="form-group">
            <label for="halls">Halls</label>
            <input type="number" id="halls" value="1" min="0">
          </div>
          <div class="form-group">
            <label for="baths">Baths</label>
            <input type="number" id="baths" value="2" min="1">
          </div>
        </div>

        <div class="form-group">
          <label for="description">Detailed Description *</label>
          <textarea id="description" required placeholder="Write a comprehensive description..."></textarea>
        </div>

        <div class="form-group">
          <label for="amenities">Amenities (comma-separated)</label>
          <input type="text" id="amenities" placeholder="e.g. Wi-Fi, AC, Pool, Security">
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="ownerName">Host Name</label>
            <input type="text" id="ownerName" placeholder="Santhosh Kumar">
          </div>
          <div class="form-group">
            <label for="ownerContact">Host Contact</label>
            <input type="email" id="ownerContact" placeholder="host@urbanbliss.com">
          </div>
        </div>

        <div class="form-row" style="margin-top: 1.5rem; gap: 1rem;">
          <button type="submit" class="btn btn-submit">Create Listing</button>
          <button type="button" class="btn" style="background:#e4e4e7; color:#3f3f46;" onclick="closePropertyAddModal()">Cancel</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Property Edit Modal Block (Separate editing block overlay) -->
  <div class="modal-overlay" id="property-edit-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 10000; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
    <div class="panel" style="max-width: 600px; width: 95%; max-height: 90vh; overflow-y: auto; background: white; border-radius: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.3); position: relative; border: 1px solid var(--card-border);">
      <button onclick="closePropertyEditModal()" style="position: absolute; top: 1.25rem; right: 1.25rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #71717a; font-weight: bold;">&times;</button>
      <h2 class="panel-title" style="margin-bottom: 1.5rem; border-bottom: 2px solid rgba(0,0,0,0.05); padding-bottom: 0.5rem;">Edit Property Details</h2>
      
      <form id="modal-edit-details-form">
        <input type="hidden" id="modal-edit-id">
        
        <div class="form-group">
          <label for="modal-edit-title">Property Title *</label>
          <input type="text" id="modal-edit-title" required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="modal-edit-location">Location (City, Country) *</label>
            <input type="text" id="modal-edit-location" required>
          </div>
          <div class="form-group">
            <label for="modal-edit-price">Price * (₹ / month)</label>
            <input type="number" id="modal-edit-price" required>
          </div>
        </div>

        <div class="form-group">
          <label for="modal-edit-imageFile">Property Image (Upload Main Photo - JPG, JPEG, PNG, WEBP - leave empty to keep existing)</label>
          <label style="display: flex; align-items: center; gap: 0.6rem; padding: 0.75rem 1rem; border-radius: 8px; border: 2px dashed #10b981; background: rgba(16,185,129,0.05); cursor: pointer; color: #10b981; font-weight: 600;">
            <span>➕</span>
            <span id="edit-image-filename">Click to upload new image</span>
            <input type="file" id="modal-edit-imageFile" accept=".jpg,.jpeg,.png,.webp" style="display:none" onchange="handleEditImagePreview(this)">
          </label>
          <div id="edit-image-preview-container" style="display: none; margin-top: 1rem; text-align: center;">
            <img id="edit-image-preview" style="max-height: 150px; border-radius: 8px; border: 1px solid var(--card-border);" src="" alt="Selected Preview">
          </div>
        </div>

        <div class="form-group">
          <label>Additional Property Images (JPG, JPEG, PNG, WEBP)</label>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem;" id="edit-additional-previews"></div>
          <label style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 8px; border: 2px dashed #10b981; background: rgba(16,185,129,0.05); cursor: pointer; color: #10b981; font-weight: 600; font-size: 0.85rem; width: auto;">
            <span>➕</span> Add Photo
            <input type="file" id="edit-additional-upload" accept=".jpg,.jpeg,.png,.webp" style="display:none" onchange="handleEditAdditionalPhoto(this)">
          </label>
        </div>


        <div class="form-row">
          <div class="form-group">
            <label for="modal-edit-beds">Beds</label>
            <input type="number" id="modal-edit-beds">
          </div>
          <div class="form-group">
            <label for="modal-edit-halls">Halls</label>
            <input type="number" id="modal-edit-halls">
          </div>
          <div class="form-group">
            <label for="modal-edit-baths">Baths</label>
            <input type="number" id="modal-edit-baths">
          </div>
        </div>

        <div class="form-group">
          <label for="modal-edit-description">Detailed Description *</label>
          <textarea id="modal-edit-description" required style="min-height: 100px;"></textarea>
        </div>

        <div class="form-group">
          <label for="modal-edit-amenities">Amenities (comma-separated)</label>
          <input type="text" id="modal-edit-amenities">
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="modal-edit-owner-name">Host Name</label>
            <input type="text" id="modal-edit-owner-name">
          </div>
          <div class="form-group">
            <label for="modal-edit-owner-contact">Host Contact Email</label>
            <input type="email" id="modal-edit-owner-contact">
          </div>
        </div>

        <div class="form-row" style="margin-top: 1.5rem; gap: 1rem;">
          <button type="submit" class="btn btn-submit">Save Changes</button>
          <button type="button" class="btn" style="background:#e4e4e7; color:#3f3f46;" onclick="closePropertyEditModal()">Cancel</button>
        </div>
      </form>
    </div>
  </div>

  <div class="toast" id="toast-notif"></div>

  <script>
    // Global properties store
    let allProperties = [];

    // Set Live Time Clock
    function updateClock() {
      const now = new Date();
      document.getElementById('live-time').innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' | ' + now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    }
    setInterval(updateClock, 1000);
    updateClock();

    // SPA switch tabs action
    function switchView(viewName) {
      document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
      });
      event.currentTarget.classList.add('active');

      document.querySelectorAll('.content-view').forEach(view => {
        view.classList.remove('active');
      });
      document.getElementById('view-' + viewName).classList.add('active');

      const titles = {
        'dashboard': 'Dashboard Overview',
        'rentals': 'Manage Rental Properties',
        'enquiries': 'Customer Requests',
        'reviews': 'Customer Reviews',
        'payment': 'Payment Details'
      };
      document.getElementById('workspace-title').innerText = titles[viewName];

      loadDashboardData();
    }

    // Fetch and display dashboard stats, listings, and dropdowns
    async function loadDashboardData() {
      try {
        // Fetch stats
        const statsRes = await fetch('/api/dashboard/stats');
        if (statsRes.ok) {
          const stats = await statsRes.json();
          document.getElementById('stat-total').innerText = stats.summary.totalRentals;
          document.getElementById('stat-price').innerText = '₹' + stats.summary.averagePrice.toLocaleString();
          document.getElementById('stat-rating').innerText = stats.summary.averageRating + ' ★';
          document.getElementById('stat-cities').innerText = stats.summary.uniqueLocations;

          // Render activities
          const feedContainer = document.getElementById('activity-feed-container');
          if (feedContainer) {
            feedContainer.innerHTML = '';
            stats.recentActivity.forEach(act => {
              const item = document.createElement('div');
              item.className = 'activity-item';
              
              const iconClass = act.type.toLowerCase();
              const iconSymbol = act.type === 'BOOKING' ? '📅' : act.type === 'LISTING' ? '🏠' : '★';

              item.innerHTML = \`
                <div class="activity-icon \${iconClass}">\${iconSymbol}</div>
                <div class="activity-details">
                  <div class="activity-msg">\${act.message}</div>
                  <div class="activity-time">\${act.time}</div>
                </div>
              \`;
              feedContainer.appendChild(item);
            });
          }

          // Draw SVG line points
          if (stats.monthlyRevenue && stats.monthlyRevenue.length > 0) {
            const maxRev = Math.max(...stats.monthlyRevenue.map(m => m.revenue));
            const points = stats.monthlyRevenue.map((m, idx) => {
              const x = 50 + idx * 104;
              const y = 180 - ((m.revenue / maxRev) * 120); 
              return { x, y };
            });

            const linePath = points.map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x},\${p.y}\`).join(' ');
            const areaPath = \`\${linePath} L \${points[points.length-1].x},180 L \${points[0].x},180 Z\`;

            document.getElementById('chart-line-path').setAttribute('d', linePath);
            document.getElementById('chart-area-path').setAttribute('d', areaPath);

            points.forEach((p, idx) => {
              const circle = document.getElementById('pt-' + idx);
              if (circle) {
                circle.setAttribute('cx', p.x);
                circle.setAttribute('cy', p.y);
              }
            });
          }
        }

        // Fetch properties list
        const propertiesRes = await fetch('/api/rentals');
        if (propertiesRes.ok) {
          allProperties = await propertiesRes.json();
          
          // Populate properties tab manager (with Edit Modal hooks)
          const listContainer = document.getElementById('listings-list');
          if (allProperties.length === 0) {
            listContainer.innerHTML = '<p style="text-align: center; color: #71717a; padding: 2rem;">No properties listed.</p>';
          } else {
            listContainer.innerHTML = '';
            allProperties.forEach(prop => {
              const item = document.createElement('div');
              item.className = 'listing-item';
              const imgUrl = prop.imageUrl.startsWith('http') || prop.imageUrl.startsWith('/') 
                ? prop.imageUrl 
                : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80';

              const ratingText = prop.rating ? '★ ' + prop.rating.toFixed(1) : '★ 5.0';
              const beds = prop.beds || 1;
              const halls = prop.halls !== undefined ? prop.halls : 1;
              const baths = prop.baths || 1;

              item.innerHTML = \`
                <img class="listing-img" src="\${imgUrl}" onerror="this.src='https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80'" alt="\${prop.title}">
                <div class="listing-info">
                  <div class="listing-header">
                    <div class="listing-title">\${prop.title}</div>
                    <div class="listing-rating">\${ratingText}</div>
                  </div>
                  <div class="listing-location">\${prop.location}</div>
                  <div class="listing-specs">\${beds} Beds &bull; \${halls} Hall &bull; \${baths} Baths</div>
                  <div class="listing-footer">
                    <div class="listing-price">\${prop.currency}\${prop.price.toLocaleString()}\${prop.period}</div>
                    <div style="display:flex; gap:0.5rem;">
                      <button class="btn-edit" onclick="openPropertyEditModal(\${prop.id})" style="background:#e0f2fe; color:#0369a1; font-weight:700; border-radius:8px; padding:0.4rem 0.75rem; font-size:0.75rem; border:none; cursor:pointer;">Edit</button>
                      <button class="btn-delete" onclick="deleteProperty(\${prop.id})">Delete</button>
                    </div>
                  </div>
                </div>
              \`;
              listContainer.appendChild(item);
            });
          }

        }
      } catch (err) {
        showToast('Error loading dashboard data', 'error');
        console.error(err);
      }
      
      // Load Enquiries
      loadEnquiries();
    }
      
    // Dynamic multiple photo files state uploader
    let addAdditionalFiles = [];
    let editAdditionalImages = [];

    function handleAddAdditionalPhoto(input) {
      const file = input.files[0];
      if (!file) return;

      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        showToast('Only JPG, JPEG, PNG, and WEBP image formats are allowed.', 'error');
        input.value = '';
        return;
      }

      addAdditionalFiles.push(file);
      input.value = '';
      renderAddAdditionalPreviews();
    }

    function removeAddAdditionalPhoto(index) {
      addAdditionalFiles.splice(index, 1);
      renderAddAdditionalPreviews();
    }

    function renderAddAdditionalPreviews() {
      const container = document.getElementById('add-additional-previews');
      container.innerHTML = '';
      
      addAdditionalFiles.forEach((file, idx) => {
        const item = document.createElement('div');
        item.style.position = 'relative';
        item.style.width = '80px';
        item.style.height = '60px';
        item.style.borderRadius = '8px';
        item.style.overflow = 'hidden';
        item.style.border = '1px solid var(--card-border)';
        
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.innerHTML = '&times;';
        deleteBtn.onclick = () => removeAddAdditionalPhoto(idx);
        deleteBtn.style.position = 'absolute';
        deleteBtn.style.top = '2px';
        deleteBtn.style.right = '2px';
        deleteBtn.style.background = '#ef4444';
        deleteBtn.style.color = 'white';
        deleteBtn.style.border = 'none';
        deleteBtn.style.borderRadius = '50%';
        deleteBtn.style.width = '18px';
        deleteBtn.style.height = '18px';
        deleteBtn.style.fontSize = '12px';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.display = 'flex';
        deleteBtn.style.alignItems = 'center';
        deleteBtn.style.justifyContent = 'center';
        deleteBtn.style.fontWeight = 'bold';
        
        item.appendChild(img);
        item.appendChild(deleteBtn);
        container.appendChild(item);
      });
    }

    function handleEditAdditionalPhoto(input) {
      const file = input.files[0];
      if (!file) return;

      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        showToast('Only JPG, JPEG, PNG, and WEBP image formats are allowed.', 'error');
        input.value = '';
        return;
      }

      editAdditionalImages.push({ type: 'new', file });
      input.value = '';
      renderEditAdditionalPreviews();
    }

    function removeEditAdditionalPhoto(index) {
      editAdditionalImages.splice(index, 1);
      renderEditAdditionalPreviews();
    }

    function renderEditAdditionalPreviews() {
      const container = document.getElementById('edit-additional-previews');
      container.innerHTML = '';
      
      editAdditionalImages.forEach((imgObj, idx) => {
        const item = document.createElement('div');
        item.style.position = 'relative';
        item.style.width = '80px';
        item.style.height = '60px';
        item.style.borderRadius = '8px';
        item.style.overflow = 'hidden';
        item.style.border = '1px solid var(--card-border)';
        
        const img = document.createElement('img');
        if (imgObj.type === 'existing') {
          img.src = imgObj.url;
        } else {
          img.src = URL.createObjectURL(imgObj.file);
        }
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.innerHTML = '&times;';
        deleteBtn.onclick = () => removeEditAdditionalPhoto(idx);
        deleteBtn.style.position = 'absolute';
        deleteBtn.style.top = '2px';
        deleteBtn.style.right = '2px';
        deleteBtn.style.background = '#ef4444';
        deleteBtn.style.color = 'white';
        deleteBtn.style.border = 'none';
        deleteBtn.style.borderRadius = '50%';
        deleteBtn.style.width = '18px';
        deleteBtn.style.height = '18px';
        deleteBtn.style.fontSize = '12px';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.display = 'flex';
        deleteBtn.style.alignItems = 'center';
        deleteBtn.style.justifyContent = 'center';
        deleteBtn.style.fontWeight = 'bold';
        
        item.appendChild(img);
        item.appendChild(deleteBtn);
        container.appendChild(item);
      });
    }

    // Property Add Modal overlay handlers
    function openPropertyAddModal() {
      addAdditionalFiles = [];
      document.getElementById('add-additional-previews').innerHTML = '';
      document.getElementById('property-add-modal').style.display = 'flex';
    }

    function closePropertyAddModal() {
      document.getElementById('property-add-modal').style.display = 'none';
      document.getElementById('add-listing-form').reset();
      document.getElementById('add-image-preview-container').style.display = 'none';
      document.getElementById('add-image-preview').src = '';
      document.getElementById('add-image-filename').textContent = 'Click to upload main image file';
      addAdditionalFiles = [];
      document.getElementById('add-additional-previews').innerHTML = '';
    }

    // Property Edit Modal handlers
    function openPropertyEditModal(id) {
      const prop = allProperties.find(p => p.id == id);
      if (!prop) return;

      document.getElementById('modal-edit-id').value = prop.id;
      document.getElementById('modal-edit-title').value = prop.title;
      document.getElementById('modal-edit-location').value = prop.location;
      document.getElementById('modal-edit-price').value = prop.price;
      document.getElementById('modal-edit-beds').value = prop.beds || 1;
      document.getElementById('modal-edit-halls').value = prop.halls !== undefined ? prop.halls : 1;
      document.getElementById('modal-edit-baths').value = prop.baths || 1;
      document.getElementById('modal-edit-description').value = prop.description || '';
      document.getElementById('modal-edit-amenities').value = prop.amenities ? prop.amenities.join(', ') : '';
      document.getElementById('modal-edit-owner-name').value = prop.owner ? prop.owner.name : '';
      document.getElementById('modal-edit-owner-contact').value = prop.owner ? prop.owner.contact : '';

      const editPreviewContainer = document.getElementById('edit-image-preview-container');
      const editPreviewImg = document.getElementById('edit-image-preview');
      document.getElementById('edit-image-filename').textContent = 'Click to upload new image';
      
      if (prop.imageUrl) {
        editPreviewImg.src = prop.imageUrl;
        editPreviewContainer.style.display = 'block';
      } else {
        editPreviewContainer.style.display = 'none';
      }

      // Initialize dynamic additional images uploader
      editAdditionalImages = prop.additionalImages 
        ? prop.additionalImages.map(url => ({ type: 'existing', url }))
        : [];
      renderEditAdditionalPreviews();

      document.getElementById('property-edit-modal').style.display = 'flex';
    }

    function closePropertyEditModal() {
      document.getElementById('property-edit-modal').style.display = 'none';
      document.getElementById('modal-edit-details-form').reset();
      document.getElementById('edit-image-preview-container').style.display = 'none';
      document.getElementById('edit-image-preview').src = '';
      editAdditionalImages = [];
      document.getElementById('edit-additional-previews').innerHTML = '';
    }

    // Submit handler for modal property editing
    document.getElementById('modal-edit-details-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('modal-edit-id').value;
      const title = document.getElementById('modal-edit-title').value;
      const location = document.getElementById('modal-edit-location').value;
      const price = document.getElementById('modal-edit-price').value;
      const beds = document.getElementById('modal-edit-beds').value;
      const halls = document.getElementById('modal-edit-halls').value;
      const baths = document.getElementById('modal-edit-baths').value;
      const description = document.getElementById('modal-edit-description').value;
      const amenitiesInput = document.getElementById('modal-edit-amenities').value;
      const ownerName = document.getElementById('modal-edit-owner-name').value;
      const ownerContact = document.getElementById('modal-edit-owner-contact').value;
      
      const imageFileInput = document.getElementById('modal-edit-imageFile');

      const amenities = amenitiesInput 
        ? amenitiesInput.split(',').map(a => a.trim()).filter(a => a.length > 0)
        : [];

      function readFileAsDataURL(file) {
        return new Promise((resolve) => {
          if (!file) return resolve(null);
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      }

      try {
        const prop = allProperties.find(p => p.id == id) || {};
        
        let mainImg = await readFileAsDataURL(imageFileInput.files[0]);
        if (!mainImg) mainImg = prop.imageUrl || '';

        const additionalImages = [];
        for (const imgObj of editAdditionalImages) {
          if (imgObj.type === 'existing') {
            additionalImages.push(imgObj.url);
          } else {
            const imgBase64 = await readFileAsDataURL(imgObj.file);
            if (imgBase64) additionalImages.push(imgBase64);
          }
        }

        const body = {
          title, location, price, imageUrl: mainImg, additionalImages,
          beds: parseInt(beds), halls: parseInt(halls), baths: parseInt(baths), description, amenities,
          owner: { name: ownerName, contact: ownerContact }
        };

        const res = await fetch(\`/api/rentals/\${id}\`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        if (res.ok) {
          showToast('Property updated successfully!', 'success');
          closePropertyEditModal();
          loadDashboardData();
        } else {
          showToast('Failed to update property details.', 'error');
        }
      } catch (err) {
        showToast('Server connection error.', 'error');
      }
    });

    // Create property handler
    document.getElementById('add-listing-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('title').value;
      const location = document.getElementById('location').value;
      const price = document.getElementById('price').value;
      const beds = document.getElementById('beds').value;
      const halls = document.getElementById('halls').value;
      const baths = document.getElementById('baths').value;
      const description = document.getElementById('description').value;
      const amenitiesInput = document.getElementById('amenities').value;
      const ownerName = document.getElementById('ownerName').value;
      const ownerContact = document.getElementById('ownerContact').value;
      
      const imageFileInput = document.getElementById('imageFile');

      const amenities = amenitiesInput 
        ? amenitiesInput.split(',').map(a => a.trim()).filter(a => a.length > 0)
        : [];

      function readFileAsDataURL(file) {
        return new Promise((resolve) => {
          if (!file) return resolve(null);
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      }

      try {
        const mainImg = await readFileAsDataURL(imageFileInput.files[0]);
        if (!mainImg) {
          showToast('Please upload a valid main property photo.', 'error');
          return;
        }

        const additionalImages = [];
        for (const file of addAdditionalFiles) {
          const imgBase64 = await readFileAsDataURL(file);
          if (imgBase64) additionalImages.push(imgBase64);
        }
        
        const body = {
          title, location, price, imageUrl: mainImg, additionalImages,
          beds: parseInt(beds), halls: parseInt(halls), baths: parseInt(baths), description, amenities,
          ownerName, ownerContact
        };

        const res = await fetch('/api/rentals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        if (res.ok) {
          showToast('Property listing created successfully!', 'success');
          closePropertyAddModal();
          loadDashboardData();
        } else {
          const errData = await res.json();
          showToast(errData.message || 'Failed to create listing', 'error');
        }
      } catch (err) {
        showToast('Server connection error', 'error');
      }
    });

    // Delete property handler
    async function deleteProperty(id) {
      if (!confirm('Are you sure you want to delete this property?')) return;
      try {
        const res = await fetch(\`/api/rentals/\${id}\`, {
          method: 'DELETE'
        });
        if (res.ok) {
          showToast('Property deleted successfully.', 'success');
          loadDashboardData();
        } else {
          showToast('Failed to delete property.', 'error');
        }
      } catch (err) {
        showToast('Server connection error', 'error');
      }
    }

    // Toast alerts
    function showToast(message, type = 'success') {
      const toast = document.getElementById('toast-notif');
      toast.innerText = message;
      toast.className = 'toast show toast-' + type;
      setTimeout(() => {
        toast.className = 'toast';
      }, 3500);
    }


    // Image URL input change handler is handled by handleAddImagePreview / handleEditImagePreview (file inputs)


    // Mock Enquiries Data & Logic
    let enquiriesData = [];
    let currentEnquiryFilter = 'All';

    function filterEnquiries(filter) {
      currentEnquiryFilter = filter;
      renderEnquiries();
    }

    async function loadEnquiries() {
      try {
        const res = await fetch('/api/enquiries');
        if (res.ok) {
          enquiriesData = await res.json();
          renderEnquiries();
        }
      } catch (e) {
        console.error('Failed to load enquiries', e);
      }
    }

    function renderEnquiries() {
      const container = document.getElementById('enquiries-list');
      const titleElem = document.getElementById('enquiries-title');
      
      if (titleElem) {
        titleElem.innerText = currentEnquiryFilter === 'All' ? 'Manage Customer Requests' : \`Manage \${currentEnquiryFilter}\`;
      }

      container.innerHTML = '';
      
      let filteredData = enquiriesData;
      if (currentEnquiryFilter === 'New Bookings' || currentEnquiryFilter === 'Pending Approvals') {
        filteredData = enquiriesData.filter(e => e.status === 'Pending');
      } else if (currentEnquiryFilter === 'Active Rentals') {
        filteredData = enquiriesData.filter(e => e.status === 'Approved');
      } else if (currentEnquiryFilter === 'Completed Rentals') {
        filteredData = enquiriesData.filter(e => e.status === 'Completed');
      } else if (currentEnquiryFilter === 'Cancelled Bookings') {
        filteredData = enquiriesData.filter(e => e.status === 'Rejected');
      }

      if (filteredData.length === 0) {
        container.innerHTML = \`<p style="text-align: center; color: #71717a;">No \${currentEnquiryFilter.toLowerCase()} found.</p>\`;
        return;
      }
      filteredData.forEach(enq => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        
        let statusBadge = '';
        if (enq.status === 'Pending') statusBadge = '<span style="background: #fef08a; color: #854d0e; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; margin-left: 0.5rem;">Pending</span>';
        else if (enq.status === 'Approved') statusBadge = '<span style="background: #bbf7d0; color: #166534; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; margin-left: 0.5rem;">Approved</span>';
        else if (enq.status === 'Rejected') statusBadge = '<span style="background: #fecaca; color: #991b1b; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; margin-left: 0.5rem;">Rejected</span>';

        let actions = '';
        if (enq.status === 'Pending') {
          actions = \`
            <button onclick="updateEnquiryStatus(\${enq.id}, 'Approved')" style="background: var(--accent-primary); color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.8rem; margin-right: 0.5rem; transition: transform 0.2s; box-shadow: 0 2px 5px rgba(16,185,129,0.3);">Approve</button>
            <button onclick="updateEnquiryStatus(\${enq.id}, 'Rejected')" style="background: #fecaca; color: #991b1b; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.8rem; transition: transform 0.2s;">Reject</button>
          \`;
        } else {
           actions = \`<span style="font-size: 0.85rem; color: #71717a; font-weight: 600;">Resolved</span>\`;
        }

        item.innerHTML = \`
          <div class="activity-icon booking">📅</div>
          <div class="activity-details" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
            <div>
              <div class="activity-msg">\${enq.propertyName} \${statusBadge}</div>
              <div class="activity-time">Guest: <strong>\${enq.guestName}</strong> | Dates: \${enq.dates} | Amount: <strong>\${enq.price}</strong></div>
            </div>
            <div>
              \${actions}
            </div>
          </div>
        \`;
        container.appendChild(item);
      });
    }

    async function updateEnquiryStatus(id, newStatus) {
      try {
        const res = await fetch(\`/api/enquiries/\${id}/status\`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus })
        });
        if (res.ok) {
          showToast('Booking ' + newStatus.toLowerCase() + ' successfully!', newStatus === 'Approved' ? 'success' : 'error');
          loadEnquiries();
        }
      } catch (err) {
        showToast('Error updating status', 'error');
      }
    }

    // Image file preview handlers
    function handleAddImagePreview(input) {
      const file = input.files[0];
      if (!file) return;
      
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        showToast('Only JPG, JPEG, PNG, and WEBP image formats are allowed.', 'error');
        input.value = '';
        document.getElementById('add-image-filename').textContent = 'Click to upload main image file';
        document.getElementById('add-image-preview-container').style.display = 'none';
        return;
      }

      document.getElementById('add-image-filename').textContent = file.name;
      const reader = new FileReader();
      reader.onload = function(e) {
        const container = document.getElementById('add-image-preview-container');
        const preview = document.getElementById('add-image-preview');
        preview.src = e.target.result;
        container.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }

    function handleEditImagePreview(input) {
      const file = input.files[0];
      if (!file) return;

      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        showToast('Only JPG, JPEG, PNG, and WEBP image formats are allowed.', 'error');
        input.value = '';
        document.getElementById('edit-image-filename').textContent = 'Click to upload new image';
        return;
      }

      document.getElementById('edit-image-filename').textContent = file.name;
      const reader = new FileReader();
      reader.onload = function(e) {
        const container = document.getElementById('edit-image-preview-container');
        const preview = document.getElementById('edit-image-preview');
        preview.src = e.target.result;
        container.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }

    // Initial load
    window.onload = loadDashboardData;
  </script>
</body>
</html>
`;

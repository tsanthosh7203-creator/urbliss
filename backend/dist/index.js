"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const express_session_1 = __importDefault(require("express-session"));
const rentals_1 = __importDefault(require("./routes/rentals"));
const dashboard_1 = __importDefault(require("./routes/dashboard"));
const enquiries_1 = __importDefault(require("./routes/enquiries"));
const adminHtml_1 = require("./views/adminHtml");
const adminLoginHtml_1 = require("./views/adminLoginHtml");
// Admin credentials (change these to your preferred username/password)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'urbanbliss@123';
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ limit: '50mb', extended: true }));
// Session middleware
app.use((0, express_session_1.default)({
    secret: 'urbanbliss-secret-key-2026',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 4 } // 4 hour session
}));
// Auth middleware for admin routes
function requireAdminAuth(req, res, next) {
    if (req.session.isAdmin) {
        return next();
    }
    res.redirect('/admin/login');
}
// Serve uploaded proof files
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '..', 'uploads')));
// Mount Modular Routes
app.use('/api/rentals', rentals_1.default);
app.use('/api/dashboard', dashboard_1.default);
app.use('/api/enquiries', enquiries_1.default);
// GET Admin Login Page
app.get('/admin/login', (req, res) => {
    if (req.session.isAdmin)
        return res.redirect('/admin');
    res.send(adminLoginHtml_1.adminLoginHtml.replace('{{ERROR_BLOCK}}', ''));
});
// POST Admin Login
app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect('/admin');
    }
    const errorBlock = `<div class="error-msg">❌ Invalid username or password. Please try again.</div>`;
    res.send(adminLoginHtml_1.adminLoginHtml.replace('{{ERROR_BLOCK}}', errorBlock));
});
// POST Admin Logout
app.post('/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/admin/login');
    });
});
// GET Admin Dashboard Panel (protected)
app.get('/admin', requireAdminAuth, (_req, res) => {
    res.status(200).send(adminHtml_1.adminHtml);
});
// Root endpoint to clear Cannot GET / error
app.get('/', (_req, res) => {
    res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>UrbanBliss API</title>
      <style>
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          background-color: #f4f4f5;
          background-image: radial-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px);
          background-size: 24px 24px;
          color: #18181b;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          margin: 0;
        }
        .card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          max-width: 500px;
          width: 100%;
          text-align: center;
        }
        h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #10b981, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p {
          color: #6b7280;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }
        .endpoints {
          text-align: left;
          background: rgba(0, 0, 0, 0.03);
          border-radius: 8px;
          padding: 1.25rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        .endpoints h3 {
          margin-top: 0;
          font-size: 1rem;
          color: #374151;
          margin-bottom: 0.75rem;
        }
        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        li {
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
        }
        li:last-child {
          margin-bottom: 0;
        }
        a {
          color: #10b981;
          text-decoration: none;
          font-weight: 600;
        }
        a:hover {
          text-decoration: underline;
        }
        .badge {
          background-color: #e0f2fe;
          color: #0369a1;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-family: monospace;
          margin-right: 0.75rem;
          display: inline-block;
          min-width: 38px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>UrbanBliss API</h1>
        <p>Backend API Server is running successfully.</p>
        <div class="endpoints">
          <h3>Available Endpoints:</h3>
          <ul>
            <li><span class="badge">GET</span><a href="/api/health" target="_blank">/api/health</a></li>
            <li><span class="badge">GET</span><a href="/api/properties" target="_blank">/api/properties</a></li>
            <li><span class="badge">GET</span><a href="/api/rentals" target="_blank">/api/rentals</a></li>
            <li><span class="badge">GET</span><a href="/api/dashboard/stats" target="_blank">/api/dashboard/stats</a></li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `);
});
// Health check endpoint
app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});
// Backward compatible endpoint for properties
app.get('/api/properties', (_req, res) => {
    res.redirect(301, '/api/rentals');
});
// Backward compatible endpoint for single property
app.get('/api/properties/:id', (req, res) => {
    res.redirect(301, `/api/rentals/${req.params.id}`);
});
// Error handling middleware
app.use((err, _req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});
// Start Server
app.listen(PORT, () => {
    console.log(`⚡️[server]: Server is running at http://localhost:${PORT}`);
});

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import session from 'express-session';
import rentalsRouter from './routes/rentals';
import dashboardRouter from './routes/dashboard';
import enquiriesRouter from './routes/enquiries';
import { adminHtml } from './views/adminHtml';
import { adminLoginHtml } from './views/adminLoginHtml';

// Admin credentials (change these to your preferred username/password)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'urbanbliss@123';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Session middleware
app.use(session({
  secret: 'urbanbliss-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 4 } // 4 hour session
}));

// Auth middleware for admin routes
function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  if ((req.session as any).isAdmin) {
    return next();
  }
  res.redirect('/admin/login');
}

// Serve uploaded proof files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Mount Modular Routes
app.use('/api/rentals', rentalsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/enquiries', enquiriesRouter);

// GET Admin Login Page
app.get('/admin/login', (req: Request, res: Response) => {
  if ((req.session as any).isAdmin) return res.redirect('/admin');
  res.send(adminLoginHtml.replace('{{ERROR_BLOCK}}', ''));
});

// POST Admin Login
app.post('/admin/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    (req.session as any).isAdmin = true;
    return res.redirect('/admin');
  }
  const errorBlock = `<div class="error-msg">❌ Invalid username or password. Please try again.</div>`;
  res.send(adminLoginHtml.replace('{{ERROR_BLOCK}}', errorBlock));
});

// POST Admin Logout
app.post('/admin/logout', (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
});

// GET Admin Dashboard Panel (protected)
app.get('/admin', requireAdminAuth, (_req: Request, res: Response) => {
  res.status(200).send(adminHtml);
});

// Root endpoint to clear Cannot GET / error
app.get('/', (_req, res: Response) => {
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
          background-color: #FFF9C4;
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
app.get('/api/health', (_req, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Backward compatible endpoint for properties
app.get('/api/properties', (_req: Request, res: Response) => {
  res.redirect(301, '/api/rentals');
});

// Backward compatible endpoint for single property
app.get('/api/properties/:id', (req: Request, res: Response) => {
  res.redirect(301, `/api/rentals/${req.params.id}`);
});

// Error handling middleware
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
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

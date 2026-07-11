"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminLoginHtml = void 0;
exports.adminLoginHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UrbanBliss - Admin Login</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      background-image:
        radial-gradient(ellipse at 20% 50%, rgba(16,185,129,0.15) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 20%, rgba(52,211,153,0.1) 0%, transparent 40%);
      position: relative;
      overflow: hidden;
    }

    /* animated dots */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 30px 30px;
      pointer-events: none;
    }

    .login-wrapper {
      width: 100%;
      max-width: 420px;
      padding: 1rem;
      position: relative;
      z-index: 1;
    }

    .logo-row {
      text-align: center;
      margin-bottom: 2rem;
    }

    .logo-text {
      font-size: 2rem;
      font-weight: 800;
      background: linear-gradient(135deg, #10b981, #34d399);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -0.04em;
    }

    .admin-badge {
      display: inline-block;
      background: rgba(16,185,129,0.15);
      border: 1px solid rgba(16,185,129,0.3);
      color: #34d399;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      letter-spacing: 0.08em;
      margin-left: 0.5rem;
      vertical-align: middle;
    }

    .card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 2.5rem;
      backdrop-filter: blur(20px);
      box-shadow: 0 25px 60px rgba(0,0,0,0.4);
    }

    .card-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #f1f5f9;
      margin-bottom: 0.4rem;
    }

    .card-subtitle {
      color: #64748b;
      font-size: 0.9rem;
      margin-bottom: 2rem;
    }

    .error-msg {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.3);
      color: #f87171;
      border-radius: 10px;
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      margin-bottom: 1.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .form-group {
      margin-bottom: 1.25rem;
    }

    label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      color: #94a3b8;
      margin-bottom: 0.5rem;
      letter-spacing: 0.02em;
    }

    input {
      width: 100%;
      padding: 0.85rem 1rem;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      color: #f1f5f9;
      font-size: 1rem;
      font-family: inherit;
      transition: all 0.2s;
      outline: none;
    }

    input::placeholder { color: #475569; }

    input:focus {
      border-color: #10b981;
      background: rgba(16,185,129,0.05);
      box-shadow: 0 0 0 3px rgba(16,185,129,0.15);
    }

    .input-icon-wrapper {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #475569;
      font-size: 1rem;
      pointer-events: none;
    }

    .input-icon-wrapper input {
      padding-left: 2.75rem;
    }

    .btn-login {
      width: 100%;
      padding: 0.9rem;
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      font-size: 1rem;
      font-weight: 700;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      margin-top: 0.5rem;
      font-family: inherit;
      transition: all 0.2s;
      letter-spacing: 0.02em;
    }

    .btn-login:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(16,185,129,0.35);
    }

    .btn-login:active {
      transform: translateY(0);
    }

    .footer-note {
      text-align: center;
      color: #334155;
      font-size: 0.8rem;
      margin-top: 1.5rem;
    }

    .lock-icon {
      width: 52px;
      height: 52px;
      background: linear-gradient(135deg, rgba(16,185,129,0.2), rgba(52,211,153,0.1));
      border: 1px solid rgba(16,185,129,0.3);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      margin: 0 auto 1.5rem;
    }
  </style>
</head>
<body>
  <div class="login-wrapper">
    <div class="logo-row">
      <span class="logo-text">UrbanBliss</span>
      <span class="admin-badge">ADMIN</span>
    </div>

    <div class="card">
      <div class="lock-icon">🔐</div>
      <h1 class="card-title">Admin Sign In</h1>
      <p class="card-subtitle">Enter your credentials to access the control panel.</p>

      {{ERROR_BLOCK}}

      <form method="POST" action="/admin/login">
        <div class="form-group">
          <label for="username">Admin Username</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">👤</span>
            <input type="text" id="username" name="username" placeholder="Enter admin username" required autocomplete="off">
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="input-icon-wrapper">
            <span class="input-icon">🔒</span>
            <input type="password" id="password" name="password" placeholder="••••••••" required>
          </div>
        </div>

        <button type="submit" class="btn-login">Sign In to Dashboard</button>
      </form>

      <p class="footer-note">🛡️ This area is restricted to authorized personnel only.</p>
    </div>
  </div>
</body>
</html>
`;

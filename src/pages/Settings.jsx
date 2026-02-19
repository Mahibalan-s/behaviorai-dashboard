import {
  Store,
  Shield,
  RefreshCw
} from "lucide-react";
import "../styles/Settings.css";

function Settings() {
  return (
    <div className="settings">

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and connections.</p>
      </div>

      {/* ================= SHOPIFY ================= */}
      <div className="card">

        <h3 className="card-title">Shopify Connection</h3>

        <div className="shopify-main">
          <div className="shopify-left">

            <div className="icon-box">
              <Store size={18} />
            </div>

            <div>
              <div className="store-name">Urban Essentials Co.</div>
              <div className="store-url">urbanessentials.myshopify.com</div>
            </div>

          </div>

          <div className="status">✓ Connected</div>
        </div>

        <div className="info-pill">
          <Shield size={14} />
          Your Shopify data is synced in read-only mode and encrypted with AES-256.
        </div>

        <div className="sync-row">

          <div>
            <div className="muted">Last sync</div>
            <div className="sync-time">Feb 14, 2026 — 2 minutes ago</div>
            <div className="muted small">Next auto-sync: In 24 hours</div>
          </div>

          <button className="ghost-btn">
            <RefreshCw size={14} />
            Refresh Now
          </button>

        </div>

      </div>

      {/* ================= BILLING ================= */}
      <div className="card">

        <h3 className="card-title">Billing</h3>

        <div className="plan-card">
          <div>
            <div className="plan-name">Growth Plan</div>
            <div className="muted">₹9,999/month • Next billing: Mar 14, 2026</div>
          </div>

          <div className="badge">Active</div>
        </div>

        <div className="usage">

          <div className="usage-top">
            <span>AI queries used</span>
            <span className="muted">34 / 100</span>
          </div>

          <div className="usage-bar">
            <div className="usage-fill"></div>
          </div>

        </div>

        <div className="billing-actions">
          <button className="ghost-btn">Change Plan</button>
          <button className="ghost-btn">Billing History</button>
        </div>

      </div>

      {/* ================= ACCOUNT ================= */}
      <div className="card">

        <h3 className="card-title">Account</h3>

        <div className="account">
          <div className="row">
            <span>Name</span>
            <strong>Priya Sharma</strong>
          </div>

          <div className="row">
            <span>Email</span>
            <strong>priya@urbanessentials.com</strong>
          </div>

          <div className="row">
            <span>Plan</span>
            <strong>Growth</strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Settings;

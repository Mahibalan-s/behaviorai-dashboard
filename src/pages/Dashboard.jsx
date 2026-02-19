import {
  IndianRupee,
  RefreshCw,
  ShoppingCart,
  Users
} from "lucide-react";

import { useNavigate } from "react-router-dom";



function Dashboard() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Dashboard</h1>
      <p className="sub-text">
        Your store intelligence at a glance.
      </p>

      {/* STATS */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-header">
            <span>Revenue (30d)</span>
            <IndianRupee size={16} />
          </div>
          <h3>—</h3>
          <p>No data yet</p>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Repeat Purchase Rate</span>
            <RefreshCw size={16} />
          </div>
          <h3>—</h3>
          <p>Connect store first</p>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Average Order Value</span>
            <ShoppingCart size={16} />
          </div>
          <h3>—</h3>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Active Customers</span>
            <Users size={16} />
          </div>
          <h3>—</h3>
        </div>

      </div>

      {/* SMART INSIGHTS */}
      <h2 className="section-title">Smart Insights</h2>

      <div className="insight-card">
        <div className="insight-left">
          💡 Connect your Shopify store to see AI-powered insights here
        </div>

        <div className="insight-right">
          <button className="setup-btn">Setup</button>
          <button
            className="copilot-btn"
            onClick={() => navigate("/copilot")}
          >
            Ask Copilot →
          </button>

        </div>
      </div>

      {/* QUICK ACTIONS */}
      <h2 className="section-title">Quick Actions</h2>

      <div className="quick-grid">

        <div
          className="quick-card"
          onClick={() => navigate("/copilot?task=churn")}
        >
          Reduce churn
        </div>

        <div
          className="quick-card"
          onClick={() => navigate("/copilot?task=targeting")}
        >
          Improve targeting
        </div>

        <div
          className="quick-card"
          onClick={() => navigate("/copilot?task=aov")}
        >
          Increase AOV
        </div>

        <div
          className="quick-card"
          onClick={() => navigate("/copilot?task=campaign")}
        >
          Plan next campaign
        </div>

      </div>

    </>
  );
}

export default Dashboard;

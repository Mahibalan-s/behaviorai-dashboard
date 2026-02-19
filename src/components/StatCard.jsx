import { IndianRupee, RefreshCw, ShoppingCart, Users } from "lucide-react";

function StatCard({ title, type }) {
  const getIcon = () => {
    switch (type) {
      case "revenue":
        return <IndianRupee size={18} />;
      case "repeat":
        return <RefreshCw size={18} />;
      case "aov":
        return <ShoppingCart size={18} />;
      case "customers":
        return <Users size={18} />;
      default:
        return null;
    }
  };

  return (
    <div className="stat-card">
      <div className="stat-header">
        <p className="stat-title">{title}</p>
        {getIcon()}
      </div>

      <h3>—</h3>
      <p className="sub-text">No data yet</p>
    </div>
  );
}

export default StatCard;

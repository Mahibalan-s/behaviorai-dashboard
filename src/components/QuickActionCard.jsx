import { TrendingDown, Target, BarChart3, Send } from "lucide-react";

function QuickActionCard({ text, type }) {
  const getIcon = () => {
    switch (type) {
      case "churn":
        return <TrendingDown size={18} />;
      case "target":
        return <Target size={18} />;
      case "aov":
        return <BarChart3 size={18} />;
      case "campaign":
        return <Send size={18} />;
      default:
        return null;
    }
  };

  return (
    <div className="quick-card">
      <div className="icon-box">{getIcon()}</div>
      <p>{text}</p>
    </div>
  );
}

export default QuickActionCard;

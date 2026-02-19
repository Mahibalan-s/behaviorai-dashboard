import { Lightbulb } from "lucide-react";

function InsightBanner() {
  return (
    <div className="insight-banner">
      <div className="insight-left">
        <Lightbulb size={20} color="#f59e0b" />
        <span>
          Connect your Shopify store to see AI-powered insights here
        </span>
      </div>

      <div>
        <button className="setup-btn">Setup</button>
        <button className="copilot-btn">Ask Copilot →</button>
      </div>
    </div>
  );
}

export default InsightBanner;

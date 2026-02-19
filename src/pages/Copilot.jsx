import { useSearchParams } from "react-router-dom";
import {
  Send,
  Sparkles,
  Flame,
  Target,
  Users,
  BarChart3,
  MapPin,
  ShoppingCart,
  RefreshCw,
  AlertTriangle,
  Package
} from "lucide-react";
import { useState, useEffect, useRef } from "react";


import "../styles/Copilot.css";


function Copilot() {
  const hasRun = useRef(false);


  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {

  if (hasRun.current) return;   // ⭐ guard
  hasRun.current = true;

  const task = searchParams.get("task");
  if (!task) return;

  const mapping = {
    churn: "How can I reduce churn?",
    targeting: "Who should I target for ads?",
    aov: "How can I increase AOV?",
    campaign: "Suggest my next campaign"
  };

  const question = mapping[task];
  if (!question) return;

  const userMsg = { type: "user", text: question };
  const aiMsg = { type: "ai", text: fakeAI(question) };

  setMessages(prev => [...prev, userMsg, aiMsg]);

}, [searchParams]);



  const suggestions = [
    { text: "Meta ad targeting", icon: <Target size={14} /> },
    { text: "Lookalike audience", icon: <Users size={14} /> },
    { text: "Reduce CAC", icon: <BarChart3 size={14} /> },
    { text: "Reduce churn", icon: <Flame size={14} /> },
    { text: "Increase AOV", icon: <ShoppingCart size={14} /> },
    { text: "Scale a city", icon: <MapPin size={14} /> }
  ];


  const fakeAI = (question) => {
    if (question.toLowerCase().includes("churn"))
      return "You have 132 customers at churn risk. Run win-back email + discount campaign.";

    if (question.toLowerCase().includes("aov"))
      return "Bundle strategy can increase AOV by ~18%. Suggest pairing top products.";

    if (question.toLowerCase().includes("target"))
      return "Women 25–34 segment generates 42% revenue. Suggest targeting Meta ads.";

    return "Based on your store signals, this opportunity can improve growth. Would you like a campaign plan?";
  };

  const sendMessage = (text) => {
    const question = text || input;
    if (!question.trim()) return;

    const userMsg = { type: "user", text: question };
    const aiMsg = { type: "ai", text: fakeAI(question) };

    setMessages(prev => [...prev, userMsg, aiMsg]);   // ✅ FIXED
    setInput("");
  };

  return (
    <div className="copilot-page">

      {/* LEFT CHAT AREA */}
      <div className="copilot-chat">

        <div className="copilot-header">
          <Sparkles size={18} />
          <div>
            <h3>AI Copilot</h3>
            <span>Ask anything about your store</span>
          </div>
        </div>

        {/* MESSAGE AREA */}
        <div className="chat-area">
          {messages.length === 0 && (
            <div className="empty">
              <Sparkles size={28} />
              <p>Pick a question below or type your own</p>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.type}`}>
              {m.text}
            </div>
          ))}
        </div>

        {/* SUGGESTIONS */}
        <div className="suggestions">
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => sendMessage(s.text)}>
              {s.icon}
              {s.text}
            </button>
          ))}
        </div>


        {/* INPUT */}
        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your store..."
          />

          <button onClick={() => sendMessage()}>
            <Send size={16} />
          </button>
        </div>

      </div>

      {/* RIGHT SNAPSHOT */}
      <div className="copilot-side">
        <h4>Store Snapshot</h4>

        <div className="snap-item">
          <RefreshCw size={16} /> Repeat Purchase Rate —
        </div>

        <div className="snap-item">
          <AlertTriangle size={16} /> Churn Risk —
        </div>

        <div className="snap-item">
          <MapPin size={16} /> Top City —
        </div>

        <div className="snap-item">
          <ShoppingCart size={16} /> AOV —
        </div>

        <div className="snap-item">
          <Package size={16} /> Top Product —
        </div>

        <div className="snap-item">
          <Users size={16} /> Active Customers —
        </div>
      </div>


    </div>
  );
}

export default Copilot;

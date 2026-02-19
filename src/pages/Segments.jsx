import { useState } from "react";
import Loyal from "../components/segments/Loyal";
import AtRisk from "../components/segments/Atrisk";
import NewCustomers from "../components/segments/NewCustomers";
import HighLTV from "../components/segments/HighLTV";
import "../styles/Segments.css";
import { motion, AnimatePresence } from "framer-motion";


function Segments() {

  const [activeTab, setActiveTab] = useState("loyal");

  return (
    <div className="segments-page">

      <h1>Segments</h1>
      <p className="sub-text">Explore customer cohorts powered by AI.</p>

      <div className="segments-tabs">

        <button
          className={activeTab === "loyal" ? "tab active" : "tab"}
          onClick={() => setActiveTab("loyal")}
        >
          Loyal Customers
        </button>

        <button
          className={activeTab === "risk" ? "tab active" : "tab"}
          onClick={() => setActiveTab("risk")}
        >
          At Risk
        </button>

        <button
          className={activeTab === "new" ? "tab active" : "tab"}
          onClick={() => setActiveTab("new")}
        >
          New Customers
        </button>

        <button
          className={activeTab === "ltv" ? "tab active" : "tab"}
          onClick={() => setActiveTab("ltv")}
        >
          High LTV
        </button>

      </div>

      <AnimatePresence mode="wait">

  {activeTab === "loyal" && (
    <motion.div
      key="loyal"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <Loyal />
    </motion.div>
  )}

  {activeTab === "risk" && (
    <motion.div
      key="risk"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <AtRisk />
    </motion.div>
  )}

  {activeTab === "new" && (
    <motion.div
      key="new"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <NewCustomers />
    </motion.div>
  )}

  {activeTab === "ltv" && (
    <motion.div
      key="ltv"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <HighLTV />
    </motion.div>
  )}

</AnimatePresence>


    </div>
  );
}

export default Segments;

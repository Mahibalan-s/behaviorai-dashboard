import { useNavigate } from "react-router-dom";
import {
    Shield,
    Lock,
    Globe,
    IndianRupee,
    Flame,
    Target,
    MapPin,
    Brain,
    BarChart3,
    Sparkles,
    BellRing,
    MessageSquare
} from "lucide-react";
import "../styles/Home.css";
import { motion } from "framer-motion";


function Home() {
    const navigate = useNavigate();

    return (
        <div className="home">



            {/* NAVBAR */}
            <nav className="navbar">
                <div className="logo">Behavior<span>AI</span></div>

                <div className="nav-center">
                    <a href="#">Features</a>
                    <a href="#">Pricing</a>
                    <a href="#">Demo</a>
                </div>

                <div className="nav-right">
                    <button
                        className="nav-btn login-btn"
                        onClick={() => navigate("/login")}
                    >
                        Log in
                    </button>

                    <button className="nav-btn trial-btn">
                        Start Free Trial
                    </button>
                </div>
            </nav>

            {/* HERO */}
            <section className="hero">

                <div className="hero-left">

                    <div className="badge">
                        ✨ AI-Powered Marketing Intelligence
                    </div>

                    <h1>
                        Your AI Marketing <br />
                        <span>Copilot for Shopify.</span>
                    </h1>

                    <p>
                        Stop guessing your marketing. Get data-backed targeting
                        and retention strategies in seconds.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary-btn">
                            Start Free Trial — Connect Shopify in 2 Minutes →
                        </button>

                        <button className="secondary-btn">
                            Book a Live Demo
                        </button>
                    </div>

                    <div className="trust-text">
                        No credit card required • Read-only Shopify access • Secure
                    </div>
                </div>

                {/* RIGHT MOCK CARD */}
                <div className="hero-right">
                    <div className="mock-window">

                        <div className="window-dots">
                            <span className="red"></span>
                            <span className="yellow"></span>
                            <span className="green"></span>
                        </div>

                        <div className="mock-grid">
                            <div className="mock-box">
                                <p>Revenue</p>
                                <h4>₹12.4L</h4>
                            </div>
                            <div className="mock-box">
                                <p>Repeat Rate</p>
                                <h4>28%</h4>
                            </div>
                            <div className="mock-box">
                                <p>AOV</p>
                                <h4>₹1,840</h4>
                            </div>
                            <div className="mock-box">
                                <p>Active</p>
                                <h4>2,847</h4>
                            </div>
                        </div>

                        <div className="mock-ai">
                            <strong>AI Copilot</strong>
                            <p>
                                Target women aged 25–34 in Bangalore. They generate
                                <b> 42% of your revenue</b> and have a <b>3.2x repeat rate.</b>
                            </p>
                        </div>

                    </div>
                </div>

            </section>

            {/* BOTTOM FEATURE BAR */}
            <div className="feature-bar">
                <div><Shield size={18} /> Read-only Shopify access</div>
                <div><Lock size={18} /> AES-256 encrypted storage</div>
                <div><Globe size={18} /> GDPR-ready</div>
                <div><IndianRupee size={18} /> Built for Indian D2C brands</div>
            </div>
            <section className="results">
                <div className="container">
                    <div className="section-badge">✨ Live Demo — Delta Shampoo Store</div>
                    <h2>See what AI found in 30 seconds</h2>
                    <p className="section-sub">
                        Here's what BehaviorAI discovered instantly after connecting a real Shopify store.
                    </p>

                    <div className="results-grid">
                        <div className="result-card">
                            <span className="pill">Retention</span>
                            <h4>480 customers likely to churn in next 30 days</h4>
                        </div>

                        <div className="result-card">
                            <span className="pill">Targeting</span>
                            <h4>Women 25–34 generate 42% of revenue</h4>
                        </div>

                        <div className="result-card">
                            <span className="pill">Geography</span>
                            <h4>Bangalore contributes 18% of revenue</h4>
                        </div>

                        <div className="result-card">
                            <span className="pill">Product</span>
                            <h4>Top product drives 35% of total revenue</h4>
                        </div>
                    </div>
                </div>
            </section>


            {/* ===== THREE STEPS ===== */}
            <section className="steps">
                <h2>Three steps to smarter marketing</h2>
                <p>No complex setup. No learning curve. Just connect and ask.</p>

                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-icon"></div>
                        <h4>Connect Shopify</h4>
                        <p>Link your store in one click.</p>
                    </div>

                    <div className="step-card">
                        <div className="step-icon"></div>
                        <h4>AI Analyzes Your Store</h4>
                        <p>Processes orders and customer behavior.</p>
                    </div>

                    <div className="step-card">
                        <div className="step-icon"></div>
                        <h4>Ask What To Do Next</h4>
                        <p>Get actionable marketing insights instantly.</p>
                    </div>
                </div>
            </section>


            {/* ===== FEATURES GRID ===== */}
            <section className="features">
                <div className="container">
                    <h2>Everything you need to make smarter decisions</h2>

                    <div className="features-grid">

                        <div className="feature-card">
                            <div className="feature-icon">
                                <BellRing size={22} strokeWidth={2} />
                            </div>
                            <h4>Smart Retention Alerts</h4>
                            <p>Identify customers about to churn before revenue drops.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <Target size={22} strokeWidth={2} />
                            </div>
                            <h4>Targeting Intelligence</h4>
                            <p>Discover which age groups and cities drive revenue.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <BarChart3 size={22} strokeWidth={2} />
                            </div>
                            <h4>Revenue Insights</h4>
                            <p>Understand what grows your store.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <MessageSquare size={22} strokeWidth={2} />
                            </div>
                            <h4>AI Copilot Chat</h4>
                            <p>Ask your store questions and get strategy-backed insights.</p>
                        </div>

                    </div>
                </div>
            </section>


            <section className="see-action">
                <div className="container">
                    <h2>See it in action</h2>
                    <p className="section-sub">
                        A glimpse into how BehaviorAI transforms your Shopify data into decisions.
                    </p>

                    <div className="action-grid">

                        {/* Dashboard Card */}
                        <div className="action-card">
                            <h4><BarChart3 size={18} /> Dashboard</h4>

                            <div className="mini-insight">
                                <div className="icon-wrap">
                                    <Flame size={18} strokeWidth={2} />
                                </div>
                                <span>132 customers at churn risk</span>
                                <span className="tag">High Priority</span>
                            </div>

                            <div className="mini-insight">
                                <Target size={18} strokeWidth={2} />
                                <span>Women 25–34 generate 42% of revenue</span>
                                <span className="tag">Key Segment</span>
                            </div>

                            <div className="mini-insight">
                                <MapPin size={18} strokeWidth={2} />
                                <span>Bangalore contributes 18% of revenue</span>
                                <span className="tag">Top City</span>
                            </div>
                        </div>


                        {/* AI Copilot Card */}
                        <div className="action-card">
                            <h4><Sparkles size={18} /> AI Copilot</h4>

                            <div className="copilot-box">
                                <p>Whom should I target for Meta ads?</p>

                                <div className="copilot-answer">
                                    <strong>Target Segment</strong>
                                    <p>Women, 25–34, Bangalore & Mumbai</p>

                                    <div className="copilot-stats">
                                        <div>42% of revenue</div>
                                        <div>3.2x repeat rate</div>
                                    </div>

                                    <small>
                                        Run a lookalike campaign on Meta with ₹500/day budget. Expected ROAS: 4.2x
                                    </small>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            <section className="trusted">
                <div className="container">
                    <h2>Trusted by growing D2C brands</h2>

                    <div className="brand-logos">
                        <span>Delta Brands</span>
                        <span>UrbanBox</span>
                        <span>PureLeaf Co.</span>
                    </div>

                    <div className="testimonial-card">
                        <div className="quote-icon">“</div>

                        <p>
                            BehaviorAI helped us uncover a high-LTV segment that increased
                            repeat purchases by 18%. It's like having a data analyst on the team.
                        </p>

                        <div className="testimonial-author">
                            <strong>Priya Sharma</strong>
                            <span>Founder, Delta Brands</span>
                        </div>
                    </div>
                </div>
            </section>



            {/* ===== PRICING ===== */}
            <section className="pricing">
                <h2>Simple, transparent pricing</h2>

                <div className="pricing-grid">
                    <div className="price-card">
                        <h3>Starter</h3>
                        <h2>₹4,999</h2>
                        <button className="secondary-btn">Start Free Trial</button>
                    </div>

                    <div className="price-card popular">
                        <h3>Growth</h3>
                        <h2>₹9,999</h2>
                        <button className="primary-btn">Start Free Trial</button>
                    </div>
                </div>
            </section>


            {/* ===== FINAL CTA ===== */}
            <section className="final-cta">
                <h2>
                    Stop guessing. <span>Start asking your data.</span>
                </h2>
                <button className="primary-btn">Start Free Trial →</button>
            </section>


            {/* ===== FOOTER ===== */}
            <footer className="footer">
                <div>BehaviorAI</div>
                <div>© 2026 BehaviorAI. All rights reserved.</div>
            </footer>

        </div>

    );
}

export default Home;

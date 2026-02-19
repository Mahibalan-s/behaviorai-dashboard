import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <h1>
          Behavior<span>AI</span>
        </h1>
        <p>Welcome back. Log in to your account.</p>
      </div>

      <div className="login-card">
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <button type="submit" className="login-button">
            Log in
          </button>
        </form>
      </div>

      <div className="signup-text">
        Don’t have an account? <span>Sign up</span>
      </div>
    </div>
  );
}

export default Login;

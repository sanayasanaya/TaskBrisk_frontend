import "../style/auth.css";
import { useState } from "react";
import bgImage from "../assets/login-background.png";
import { apiPost } from "../api/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Enter email & password");
      return;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    try {
      setLoading(true);
      setError("");

      const response = await apiPost("/api/member/user-login/", {
        email: email.trim(),       // spaces remove karta hai
        password: password.trim(), //  spaces remove karta hai
      });

      console.log("FULL RESPONSE:", JSON.stringify(response, null, 2));

      if (response.ok) {
        // response.data mein actual backend data hai
        const token = response.data?.access || response.data?.token;
        const userData = response.data?.user;

        if (token) {
          localStorage.setItem("token", token);
          if (userData) {
            localStorage.setItem("user", JSON.stringify(userData));
          }
          navigate("/dashboard");
        } else {
          setError("Token nahi mila. Backend check karo.");
        }
      } else {
        // Backend ne error diya
        setError(
          response.data?.error ||
          response.data?.detail ||
          response.data?.message ||
          "Invalid credentials"
        );
      }

    } catch (err) {
      console.log("CATCH ERROR:", err);
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login to TaskBrisk</h2>

        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {error && <p className="error-text">{error}</p>}

        <div className="login-links">
          <a href="/forgot-password">Forgot Password?</a>
          <p>
            Don't have an account? <a href="/register">Sign Up</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
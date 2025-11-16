import "./Login.css";
import { useState } from "react";
import bgImage from "../media/login-background.jpg";
import { apiPost } from "../../utils/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";



function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    try {
      setLoading(true);

      const { ok, data } = await apiPost(
        "/api/member/user-login/",
        {
          email,
          password,
        }
      );

      if (ok) {
        console.log("Success:", data);

        if (data.token) localStorage.setItem("token", data.token);
        if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

        alert(data.message || "Login successful");

        window.location.href = "/";
      } else {
        console.log("Error:", data);
        alert(data.error || "Login failed");
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error — backend not reachable");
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

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-wrapper" style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%" }}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "18px",
              color: "#444",
            }}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>



        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        <div className="login-links">
          <a href="/">Forgot Password?</a>
          <p>
            Don't have an account? <a href="/register">Sign Up</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;

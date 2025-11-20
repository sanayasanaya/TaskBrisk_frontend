import "../../style/auth.css";
import { useState } from "react";
import bgImage from "../../asets/login-background.png";
import { apiPost } from "../../utils/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return alert("Enter your email");

    setLoading(true);
    const { ok, data } = await apiPost("/api/member/forgot-password/", {
      email,
    });
    setLoading(false);

    if (ok) alert("Password reset mail sent!");
    else alert(data.error || "Error sending reset mail");
  };

  return (
    <div className="login-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Reset Password</h2>

        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Reset"}
        </button>

        <div className="login-links">
          <a href="/login">Back to Login</a>
        </div>
      </form>
    </div>
  );
}

import "../../style/auth.css";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { apiPost } from "../../utils/api";
import bgImage from "../../asets/login-background.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ResetPassword() {
  const { uid, token } = useParams();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { ok, data } = await apiPost("/api/member/reset-password/", {
      uid,
      token,
      password,
    });

    if (ok) {
      alert("Password reset successfully!");
      window.location.href = "/login";
    } else {
      alert(data.error);
    }
  };

  return (
    <div className="login-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Create New Password</h2>

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
}

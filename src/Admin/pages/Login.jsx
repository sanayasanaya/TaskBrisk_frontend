import './Login.css';
import { useState } from 'react';
import bgImage from "../media/login-background.jpg"; 

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:8000/api/member/user-login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });

    const data = await res.json();

    if (res.ok) {
      // login successful
      console.log("Success:", data);
      alert(data.message || "Login successful");
      // OPTIONAL: redirect user to dashboard
      // window.location.href = "/dashboard";
    } else {
      // backend returned an error
      console.log("Error:", data);
      alert(data.error || "Login failed");
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("Network error — check backend is running");
  }
};

  return (
    <div className="login-container"  style={{ backgroundImage: `url(${bgImage})` }}>
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login to TaskBrisk</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
        
        <div className="login-links">
        <a href="#">Forgot Password?</a>
        <p>Don't have an account? <a href="/register">Sign Up</a></p>
        </div>

      </form>
    </div>
  );
}

export default Login;

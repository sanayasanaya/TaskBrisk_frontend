import './Login.css';
import { useState } from 'react';
import bgImage from "../media/login-background.jpg"; 

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
    alert("Login Submitted");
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

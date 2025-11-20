import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login.jsx";
import Register from "./components/auth/user_registeration.jsx";
import ForgotPassword from "./components/auth/forget_password.jsx";
import ResetPassword from "./components/auth/reset_password.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/login" element={<Login />} />
        {/* Register Page */}
        <Route path="/register" element={<Register />} />
        {/* Forget Password */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* Reset Password */}
        <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />
        {/* Default Route */}
        <Route path="/" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

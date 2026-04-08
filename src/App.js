import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './auth/login.jsx'
import Register from "./auth/user_registeration.jsx";
import ForgotPassword from "./auth/forget_password.jsx";
import ResetPassword from './auth/reset_password.jsx'
import Dashboard from "./pages/dashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Login />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

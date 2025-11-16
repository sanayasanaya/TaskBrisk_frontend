import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Admin/pages/Login.jsx";
import Register from "./Admin/pages/user_registeration.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Register Page */}
        <Route path="/register" element={<Register />} />

        {/* Default Route */}
        <Route path="/" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

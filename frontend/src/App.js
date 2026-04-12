import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AddSpace from "./pages/AddSpace";
import Dashboard from "./pages/Dashboard";
import Spaces from "./pages/Spaces";

function App() {
  const isLoggedIn = localStorage.getItem("user");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
  isLoggedIn ? <Dashboard /> : <Navigate to="/login" />
} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add-space" element={<AddSpace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/spaces" element={<Spaces />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
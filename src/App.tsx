import { Routes, Route, Navigate } from "react-router-dom";

import Products from "./pages/Products";
import Transactions from "./pages/Transactions";
import Chat from "./pages/chat";
import Dashboard from "./pages/Dashboard";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Navbar from "./components/Navbar";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      {/* ✅ Navbar hanya muncul kalau login */}
      {token && <Navbar />}

      <Routes>
        {/* 🔓 PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 PRIVATE (pakai proteksi) */}
        <Route
          path="/"
          element={token ? <Products /> : <Navigate to="/login" />}
        />
        <Route
          path="/products"
          element={token ? <Products /> : <Navigate to="/login" />}
        />
        <Route
          path="/transactions"
          element={token ? <Transactions /> : <Navigate to="/login" />}
        />
        <Route
          path="/chat"
          element={token ? <Chat /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}

export default App;

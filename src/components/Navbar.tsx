import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/products">Products</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/chat">AI Chat</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="bg-red-500 px-4 py-1 rounded"
      >
        Logout
      </button>
    </nav>
  );
}

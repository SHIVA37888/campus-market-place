import { useContext } from "react";
import { Link } from "react-router-dom"; // 1. Import Link at the top!
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo links back to Home Grid */}
        <Link to="/" className="text-2xl font-bold text-emerald-400 tracking-tight cursor-pointer">
          Campus<span className="text-white font-medium">Market</span>
        </Link>

        <div className="flex items-center space-x-6">
          {user ? (
            <>
              <Link to="/" className="text-slate-300 hover:text-emerald-400 font-medium transition-colors cursor-pointer">
                Browse Feed
              </Link>
              <Link to="/chat" className="text-slate-300 hover:text-emerald-400 font-medium transition-colors cursor-pointer">
                Messages
              </Link>
              
              <div className="h-4 w-px bg-slate-700" />
              <span className="text-slate-400 text-sm">Hello, <span className="text-white font-semibold">{user.name}</span></span>
              <button onClick={logout} className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white px-4 py-2 rounded-lg text-sm font-medium border border-red-500/20 transition-all cursor-pointer">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors cursor-pointer">
                Sign In
              </Link>
              <Link to="/register" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition-all cursor-pointer">
                Join Platform
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
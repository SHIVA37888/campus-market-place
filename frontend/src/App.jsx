import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Navbar from "./components/TempNav"; // or TempNav
import HomeFeed from "./pages/HomeFeed";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import PostItem from "./pages/PostItem"; // 1. Add import statement at top
function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <main className="max-w-7xl mx-auto p-6">
          <Routes>
            {/* Main Feed Page - Accessible to Everyone */}
            <Route path="/" element={<HomeFeed />} />

            {/* Auth Pages - Redirect to Home if already logged in */}
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

            {/* We will add our Chat page route here in the next step! */}
            <Route path="/" element={<HomeFeed />} />
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
            <Route path="/chat" element={user ? <Chat /> : <Navigate to="/login" />} />
            {/* The chat route now expects a dynamic receiver ID parameter */}
            <Route path="/chat/:receiverId" element={user ? <Chat /> : <Navigate to="/login" />} />
            <Route path="/chat/:receiverId" element={user ? <Chat /> : <Navigate to="/login" />} />
            <Route path="/post-item" element={user ? <PostItem /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
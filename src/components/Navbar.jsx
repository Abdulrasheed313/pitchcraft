import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/config";

export default function Navbar() {
  const { currentUser } = useAuth();

  const handleLogout = () => auth.signOut();

  return (
    <nav className="p-4 bg-gray-100 flex justify-between">
      <Link to="/" className="font-bold">PitchCraft</Link>
      <div className="flex gap-4">
        {currentUser ? (
          <>
            <span>{currentUser.email || currentUser.uid}</span>
            <button onClick={handleLogout} className="px-2 py-1 border rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="px-2 py-1 border rounded">Login</Link>
            <Link to="/signup" className="px-2 py-1 border rounded">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

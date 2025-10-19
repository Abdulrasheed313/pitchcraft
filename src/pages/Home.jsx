import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">PitchCraft</h1>
        <p className="text-gray-700 mb-6">AI-powered startup pitches instantly.</p>
        <div className="flex gap-4">
          {!currentUser && <Link to="/signup" className="px-4 py-2 bg-indigo-600 text-white rounded">Get started</Link>}
          <Link to="/create-pitch" className="px-4 py-2 border rounded">Try demo</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

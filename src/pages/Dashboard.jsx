import React, { useEffect, useState } from "react";  // only once at the top
import Navbar from "../components/Navbar";
import PitchCard from "../components/PitchCard";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [pitches, setPitches] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    const col = collection(db, "pitches");
    const q = query(col, where("userId", "==", currentUser.uid));
    const unsub = onSnapshot(q, snap => {
      const arr = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPitches(arr);
    });

    return unsub;
  }, [currentUser]);

  const filteredPitches = pitches.filter(p =>
    p.ideaText.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Pitches</h2>
          <a href="/create-pitch" className="px-4 py-2 bg-indigo-600 text-white rounded">Create New</a>
        </div>

        <input
          type="text"
          placeholder="Search pitches..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        {filteredPitches.length === 0 ? (
          <p className="text-gray-500">No pitches found.</p>
        ) : (
          <div className="grid gap-4">
            {filteredPitches.map(pitch => (
              <PitchCard key={pitch.id} pitch={pitch} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CreatePitch() {
  const { currentUser } = useAuth();
  const [idea, setIdea] = useState("");
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGeneratePitch = async () => {
    if (!idea.trim()) {
      alert("Please enter your startup idea!");
      return;
    }
    setLoading(true);

    try {
      // 🔹 Dynamic pitch generation (placeholder logic)
      const response = {
        name: `${idea.split(" ")[0]}App`,
        tagline: `Revolutionizing ${idea}`,
        pitch: `A simple solution to ${idea.toLowerCase()}.`,
        problem: `Problem: ${idea.toLowerCase()} is challenging.`,
        solution: `Solution: We make ${idea.toLowerCase()} easy and efficient.`,
        audience: "Students and Professionals",
        landingCopy: `Discover how ${idea} can improve your life!`
      };

      setGeneratedPitch(response);

      // 🔹 Save to Firestore
      await addDoc(collection(db, "pitches"), {
        userId: currentUser.uid,
        ideaText: idea,
        ...response,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error generating pitch:", error);
    }

    setLoading(false);
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Create Pitch</h1>
        {!currentUser ? (
          <p className="mb-4 text-red-500">Please login to save your pitch.</p>
        ) : (
          <p className="mb-4 text-gray-700">Logged in as: {currentUser.email || currentUser.uid}</p>
        )}

        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your startup idea..."
          className="w-full border p-2 mb-4 rounded"
        />

        <button
          onClick={handleGeneratePitch}
          className="px-4 py-2 bg-indigo-600 text-white rounded mb-4"
          disabled={loading || !currentUser}
        >
          {loading ? "Generating..." : "Generate Pitch"}
        </button>

        {generatedPitch && (
          <div className="mt-6 p-4 border rounded bg-gray-50">
            <h2 className="text-xl font-bold">{generatedPitch.name}</h2>
            <p className="text-gray-700">{generatedPitch.tagline}</p>
            <p className="mt-2"><strong>Pitch:</strong> {generatedPitch.pitch}</p>
            <p><strong>Problem:</strong> {generatedPitch.problem}</p>
            <p><strong>Solution:</strong> {generatedPitch.solution}</p>
            <p><strong>Audience:</strong> {generatedPitch.audience}</p>
            <p><strong>Landing Copy:</strong> {generatedPitch.landingCopy}</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

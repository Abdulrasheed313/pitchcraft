// src/components/PitchForm.jsx
import React, { useState } from "react";
import axios from "axios";

export default function PitchForm({ onGenerated }) {
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idea.trim()) return alert("Write your idea");
    setLoading(true);
    try {
      const res = await axios.post("/api/openai", { idea, industry, tone });
      onGenerated(res.data);
    } catch (err) {
      alert(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea value={idea} onChange={(e)=>setIdea(e.target.value)} className="w-full p-3 border rounded" rows={5} placeholder="Describe your startup idea"></textarea>
      <input value={industry} onChange={(e)=>setIndustry(e.target.value)} className="w-full p-3 border rounded" placeholder="Industry (e.g. Education)" />
      <select value={tone} onChange={(e)=>setTone(e.target.value)} className="w-full p-3 border rounded">
        <option>Professional</option>
        <option>Casual</option>
        <option>Exciting</option>
      </select>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={loading}>{loading ? "Generating..." : "Generate Pitch"}</button>
    </form>
  );
}

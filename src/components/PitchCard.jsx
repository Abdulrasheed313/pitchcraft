import React, { useState } from "react";
import { db } from "../firebase/config";
import { doc, deleteDoc, updateDoc } from "firebase/firestore";

export default function PitchCard({ pitch }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(pitch.ideaText);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this pitch?")) return;
    await deleteDoc(doc(db, "pitches", pitch.id));
  };

  const handleSave = async () => {
    await updateDoc(doc(db, "pitches", pitch.id), { ideaText: editText });
    setIsEditing(false);
  };

  return (
    <div className="border p-4 rounded bg-gray-50 shadow-sm">
      <h3 className="text-lg font-bold">{pitch.name}</h3>
      <p className="text-gray-700">{pitch.tagline}</p>
      {isEditing ? (
        <>
          <textarea
            className="w-full border p-2 my-2 rounded"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <div className="flex gap-2 mt-2">
            <button
              className="px-3 py-1 bg-green-600 text-white rounded"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              className="px-3 py-1 bg-gray-400 text-white rounded"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p><strong>Idea:</strong> {pitch.ideaText}</p>
          <p><strong>Pitch:</strong> {pitch.pitch}</p>
          <p><strong>Problem:</strong> {pitch.problem}</p>
          <p><strong>Solution:</strong> {pitch.solution}</p>
          <p><strong>Audience:</strong> {pitch.audience}</p>
          <p><strong>Landing Copy:</strong> {pitch.landingCopy}</p>

          <div className="flex gap-2 mt-2">
            <button
              className="px-3 py-1 bg-yellow-500 text-white rounded"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="px-3 py-1 bg-red-600 text-white rounded"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

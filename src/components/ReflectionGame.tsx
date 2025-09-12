import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

export default function ReflectionGame() {
  const [entry, setEntry] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (entry.trim()) setSubmitted(true);
  };

  const { dbUser } = useDBUser();

  // Check if user has logged mood for the day
  const { data, isLoading } = useQuery({
    queryKey: ["trackActivity"],
    queryFn: () => {
      return axiosInstance.post("/eq/track-activity", {
        firebaseUID: dbUser?.firebaseUID,
        title: "Box Breathing",
        description: "Breathing techniques to calm the mind",
      });
    },
    retry: 10,
    enabled: !!dbUser?.firebaseUID,
  });

  console.log(data, isLoading);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          📝 Daily Reflection
        </h2>

        {!submitted ? (
          <>
            <p className="mb-4 text-gray-600">
              Take a moment to reflect on your day. Write down your thoughts
              below:
            </p>
            <textarea
              className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none mb-4 resize-none"
              rows={5}
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              placeholder="Write your reflection here..."
            />
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <span>{entry.length} / 300 characters</span>
              {entry.length > 0 && <span>🌟 Keep going!</span>}
            </div>
            <button
              onClick={handleSubmit}
              disabled={!entry.trim()}
              className={`px-6 py-2 rounded-lg font-semibold shadow-md transition
                ${
                  entry.trim()
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              Submit
            </button>
          </>
        ) : (
          <>
            <p className="text-green-700 font-semibold text-lg mb-4">
              ✅ Reflection saved! Great job.
            </p>
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl shadow-sm text-left text-gray-700 mb-4">
              <p className="italic">"{entry}"</p>
            </div>
            <button
              onClick={() => {
                setEntry("");
                setSubmitted(false);
              }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 shadow"
            >
              Write Another
            </button>
          </>
        )}
      </div>
    </div>
  );
}

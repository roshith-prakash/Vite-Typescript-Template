// EmpathyGame.jsx
import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

const scenarios = [
  {
    text: "A friend seems sad but says they're fine.",
    options: ["Ignore", "Ask how they feel", "Tell them to cheer up"],
    correct: 1,
  },
  {
    text: "Someone gets frustrated during a group project.",
    options: ["Criticize", "Listen & offer help", "Leave them alone"],
    correct: 1,
  },
];

export default function EmpathyGame() {
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState({}); // track chosen answers

  const handleAnswer = (i, idx) => {
    if (selected[idx] !== undefined) return; // prevent re-answering
    setSelected((prev) => ({ ...prev, [idx]: i }));
    if (i === scenarios[idx].correct) {
      setScore((prev) => prev + 1);
    }
  };

  const { dbUser } = useDBUser();

  // Check if user has logged mood for the day
  const { data, isLoading } = useQuery({
    queryKey: ["trackActivity"],
    queryFn: () => {
      return axiosInstance.post("/eq/track-activity", {
        firebaseUID: dbUser?.firebaseUID,
        title: "Empathy game",
        description: "Techniques to improve empathy",
      });
    },
    retry: 10,
    enabled: !!dbUser?.firebaseUID,
  });

  console.log(data, isLoading);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          🌟 Empathy Challenge
        </h2>
        <p className="text-gray-600 mb-6 text-center">
          Practice empathy by choosing the most thoughtful response.
        </p>

        {scenarios.map((s, idx) => (
          <div
            key={idx}
            className="mb-6 p-4 border rounded-xl shadow-sm hover:shadow-md transition bg-gray-50"
          >
            <p className="font-medium text-gray-700 mb-3">
              <span className="text-indigo-600 font-semibold">
                Question {idx + 1} of {scenarios.length}:
              </span>{" "}
              {s.text}
            </p>
            <div className="flex flex-col gap-2">
              {s.options.map((opt, i) => {
                const isSelected = selected[idx] === i;
                const isCorrect = s.correct === i;

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i, idx)}
                    disabled={selected[idx] !== undefined}
                    className={`px-4 py-2 rounded-lg border transition font-medium text-left
                      ${
                        isSelected
                          ? isCorrect
                            ? "bg-green-100 border-green-400 text-green-700"
                            : "bg-red-100 border-red-400 text-red-700"
                          : "bg-white hover:bg-gray-100"
                      }
                    `}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center">
          <p className="text-lg font-semibold text-green-600">
            ✅ Score: {score} / {scenarios.length}
          </p>
        </div>
      </div>
    </div>
  );
}

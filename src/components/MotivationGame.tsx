import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

export default function MotivationGame() {
  const [goals, setGoals] = useState(["", "", ""]);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (index, value) => {
    const newGoals = [...goals];
    newGoals[index] = value;
    setGoals(newGoals);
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

  const progress =
    (goals.filter((g) => g.trim() !== "").length / goals.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          💪 Motivation Game
        </h2>

        {!submitted ? (
          <>
            <p className="mb-4 text-gray-600">
              🎯 Write 3 small goals for this week:
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-3 rounded-full mb-6">
              <div
                className="h-3 bg-yellow-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Goal Inputs */}
            <div className="space-y-3 mb-4">
              {goals.map((g, i) => (
                <input
                  key={i}
                  type="text"
                  value={g}
                  onChange={(e) => handleChange(i, e.target.value)}
                  className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  placeholder={`Goal ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setSubmitted(true)}
              disabled={goals.every((g) => g.trim() === "")}
              className={`px-6 py-2 rounded-lg font-semibold shadow-md transition
                ${
                  goals.every((g) => g.trim() === "")
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-yellow-500 text-white hover:bg-yellow-600"
                }`}
            >
              Submit
            </button>
          </>
        ) : (
          <>
            <p className="text-green-700 font-semibold text-lg mb-4">
              ✅ Goals saved! Stay motivated 🚀
            </p>

            <div className="grid gap-3 mb-4">
              {goals.map((g, i) =>
                g ? (
                  <div
                    key={i}
                    className="p-3 bg-green-50 border border-green-200 rounded-xl shadow-sm text-green-700 font-medium flex items-center gap-2"
                  >
                    🌟 {g}
                  </div>
                ) : null
              )}
            </div>

            <button
              onClick={() => {
                setGoals(["", "", ""]);
                setSubmitted(false);
              }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 shadow"
            >
              Restart
            </button>
          </>
        )}
      </div>
    </div>
  );
}

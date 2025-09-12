import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

const questions = [
  "Take 5 deep breaths slowly",
  "Notice 3 things you can see around you",
  "Focus on the feeling of your feet on the ground",
  "Identify one positive thought you had today",
];

export default function MindfulnessQuiz() {
  const [done, setDone] = useState([]);

  const handleComplete = (i) => {
    if (!done.includes(i)) setDone([...done, i]);
  };

  const progress = (done.length / questions.length) * 100;
  const allDone = done.length === questions.length;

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
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-lg w-full bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          🧘 Mindfulness Practice
        </h2>
        <p className="text-gray-600 mb-6 text-center">
          Follow each task and mark it as complete.
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-3 rounded-full mb-6">
          <div
            className="h-3 bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Task Buttons */}
        <div className="flex flex-col gap-3">
          {questions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleComplete(i)}
              className={`flex items-center justify-between p-3 rounded-lg shadow-sm transition-all font-medium
                ${
                  done.includes(i)
                    ? "bg-green-500 text-white line-through"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }
              `}
            >
              {q}
              {done.includes(i) && <span className="ml-2">✅</span>}
            </button>
          ))}
        </div>

        {/* Completion Message */}
        {allDone && (
          <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg text-center">
            <p className="text-green-700 font-semibold text-lg">
              🎉 Great job! You completed all mindfulness steps.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

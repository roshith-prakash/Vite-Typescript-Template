// GoalTracker.jsx
import React, { useState } from "react";

export default function GoalTracker() {
  const [goals, setGoals] = useState(["", "", ""]);
  const [completed, setCompleted] = useState([false, false, false]);

  const toggleComplete = (i) => {
    setCompleted((prev) => {
      const copy = [...prev];
      copy[i] = !copy[i];
      return copy;
    });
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

  const progress = (completed.filter((c) => c).length / completed.length) * 100;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          🎯 Goal Tracker
        </h2>
        <p className="text-gray-600 mb-6 text-center">
          Write down your goals and mark them off as you achieve them.
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-3 rounded-full mb-6">
          <div
            className="h-3 bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {goals.map((goal, i) => (
            <div
              key={i}
              className={`flex items-center justify-between border rounded-xl p-3 shadow-sm transition ${
                completed[i] ? "bg-green-50" : "bg-gray-50"
              }`}
            >
              <input
                type="text"
                className={`flex-1 bg-transparent focus:outline-none text-gray-700 font-medium ${
                  completed[i] ? "line-through text-gray-400" : ""
                }`}
                placeholder={`Goal ${i + 1}`}
                value={goal}
                onChange={(e) =>
                  setGoals((prev) => {
                    const copy = [...prev];
                    copy[i] = e.target.value;
                    return copy;
                  })
                }
              />
              <button
                onClick={() => toggleComplete(i)}
                className={`ml-3 px-3 py-1 rounded-lg font-semibold text-sm transition ${
                  completed[i]
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {completed[i] ? "Done" : "Mark"}
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="text-center mt-6">
          <p className="text-gray-700 font-medium">
            ✅ {completed.filter((c) => c).length} / {goals.length} goals
            completed
          </p>
        </div>
      </div>
    </div>
  );
}

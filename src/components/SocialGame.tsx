// SocialGame.jsx
import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const conversations = [
  {
    text: "You meet a new colleague.",
    options: ["👋 Say hi", "🙈 Ignore", "😎 Talk about yourself"],
    correct: 0,
  },
  {
    text: "Group project conflict arises.",
    options: ["😡 Shout", "🧘 Listen & mediate", "😶 Do nothing"],
    correct: 1,
  },
  {
    text: "A friend shares some good news.",
    options: ["🎉 Congratulate them", "😐 Change the topic", "🙄 Downplay it"],
    correct: 0,
  },
  {
    text: "Someone looks upset in class.",
    options: [
      "🤔 Ask if they’re okay",
      "😅 Make a joke about it",
      "🚶 Walk away",
    ],
    correct: 0,
  },
  {
    text: "You join a new team activity.",
    options: [
      "🙂 Introduce yourself",
      "📱 Stay on your phone",
      "😴 Stay quiet",
    ],
    correct: 0,
  },
];

export default function SocialGame() {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState({});
  const [current, setCurrent] = useState(0);

  const handleAnswer = (i) => {
    if (answered[current] !== undefined) return; // prevent re-answering
    setAnswered({ ...answered, [current]: i });

    if (i === conversations[current].correct) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (current < conversations.length - 1) {
        setCurrent((prev) => prev + 1);
      }
    }, 800);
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

  const progress = ((current + 1) / conversations.length) * 100;

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl shadow-lg max-w-lg mx-auto text-center">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        🎯 Social Skills Challenge
      </h2>

      {current < conversations.length ? (
        <div className="bg-white p-4 rounded-xl shadow-md transition-all">
          <p className="text-gray-700 font-medium mb-4">
            {conversations[current].text}
          </p>
          <div className="flex flex-col gap-2">
            {conversations[current].options.map((opt, i) => {
              const isAnswered = answered[current] !== undefined;
              const isCorrect = conversations[current].correct === i;
              const isChosen = answered[current] === i;

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={isAnswered}
                  className={`px-4 py-2 rounded-lg shadow-sm transition-all ${
                    isAnswered
                      ? isCorrect
                        ? "bg-green-500 text-white"
                        : isChosen
                        ? "bg-red-500 text-white"
                        : "bg-gray-200 text-gray-500"
                      : "bg-blue-100 hover:bg-blue-200 text-gray-800"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-lg font-semibold text-gray-700 mb-2">
            🎉 Game Over!
          </p>
          <p className="text-blue-600 font-bold mb-4">
            You scored {score} / {conversations.length}
          </p>
          <button
            onClick={() => {
              setScore(0);
              setAnswered({});
              setCurrent(0);
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}

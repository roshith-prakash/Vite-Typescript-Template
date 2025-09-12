import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

const cardsData = ["😀", "😢", "😡", "😱", "😀", "😢", "😡", "😱"];

export default function MemoryGame() {
  const [cards, setCards] = useState(shuffleArray(cardsData));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  function shuffleArray(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  const handleClick = (index) => {
    if (flipped.includes(index) || matched.includes(cards[index])) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched((prev) => [...prev, cards[first]]);
      }
      setTimeout(() => setFlipped([]), 800);
    }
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

  const allMatched = matched.length === cardsData.length / 2;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-6">
      <h2 className="text-3xl font-bold mb-2">🧠 Memory Match</h2>
      <p className="text-gray-600 mb-6">
        Match the pairs of emotions. Moves:{" "}
        <span className="font-semibold text-indigo-600">{moves}</span>
      </p>

      <div className="grid grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(card);
          return (
            <div
              key={idx}
              onClick={() => handleClick(idx)}
              className={`w-20 h-20 flex items-center justify-center text-3xl rounded-xl shadow-md cursor-pointer transform transition duration-300 ${
                isFlipped
                  ? "bg-indigo-500 text-white rotate-y-0"
                  : "bg-gray-300 text-transparent hover:bg-gray-400"
              }`}
            >
              {isFlipped ? card : "?"}
            </div>
          );
        })}
      </div>

      {allMatched && (
        <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-xl shadow">
          <p className="text-green-700 font-semibold text-lg">
            🎉 You matched all pairs in {moves} moves!
          </p>
        </div>
      )}
    </div>
  );
}

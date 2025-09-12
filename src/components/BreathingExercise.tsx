import { useDBUser } from "@/context/UserContext";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import React, { useState, useEffect, useRef } from "react";

export default function BreathingExercisePage() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState("inhale");
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const intervalRef = useRef(null);

  const phaseConfig = {
    inhale: {
      duration: 4,
      next: "hold1",
      instruction: "Breathe In",
      color: "from-emerald-400 to-emerald-600",
    },
    hold1: {
      duration: 4,
      next: "exhale",
      instruction: "Hold",
      color: "from-amber-400 to-amber-600",
    },
    exhale: {
      duration: 4,
      next: "hold2",
      instruction: "Breathe Out",
      color: "from-blue-400 to-blue-600",
    },
    hold2: {
      duration: 4,
      next: "inhale",
      instruction: "Hold",
      color: "from-purple-400 to-purple-600",
    },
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

  const resetExercise = () => {
    setIsActive(false);
    setPhase("inhale");
    setTimeLeft(phaseConfig["inhale"].duration);
    setCycleCount(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const toggleExercise = () => setIsActive((prev) => !prev);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const nextPhase = phaseConfig[phase].next;
            setPhase(nextPhase);
            if (nextPhase === "inhale") setCycleCount((c) => c + 1);
            return phaseConfig[nextPhase].duration;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, [isActive, phase]);

  const currentConfig = phaseConfig[phase];
  const progress =
    ((currentConfig.duration - timeLeft) / currentConfig.duration) * 100;

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-50 to-gray-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        🌬️ Box Breathing
      </h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        A calming breathing technique to help you reduce stress and improve
        focus. Follow the timer and instructions below.
      </p>

      <div className="relative flex items-center justify-center my-6">
        <div
          className={`absolute w-72 h-72 rounded-full bg-gradient-to-r ${currentConfig.color} opacity-10 blur-xl`}
          style={{ transition: "all 1s linear" }}
        />
        <div
          className={`w-56 h-56 relative rounded-full bg-gradient-to-r ${currentConfig.color} shadow-2xl flex items-center justify-center`}
        >
          <div
            className="absolute inset-0 rounded-full bg-white/20 dark:bg-black/20 transition-all duration-1000"
            style={{
              transform: `scale(${progress / 100})`,
              opacity: isActive ? 1 : 0.3,
            }}
          />
          <div className="text-5xl font-bold text-white">{timeLeft}</div>
        </div>
      </div>

      <p className="mb-2 text-gray-700 text-xl">{currentConfig.instruction}</p>
      <p className="mb-6 text-gray-500">Cycle: {cycleCount}</p>

      <div className="flex justify-center gap-4">
        <button
          onClick={toggleExercise}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-md"
        >
          {isActive ? "Pause" : "Start"}
        </button>
        <button
          onClick={resetExercise}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow-md"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

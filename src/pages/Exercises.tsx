import { Link } from "react-router-dom";
import {
  Wind,
  Smile,
  Flower,
  Target,
  Brain,
  Rocket,
  BookOpen,
  Users,
} from "lucide-react";
import { useDBUser } from "@/context/UserContext";

// Map EQ levels to exercises with links
const exercises = [
  {
    title: "Mindful Breathing",
    description: "Calm your mind with guided breathing exercises.",
    difficulty: "Easy",
    path: "/breathing",
    icon: <Wind className="w-8 h-8 text-white" />,
    color: "from-green-400 to-green-600",
  },
  {
    title: "Emotion Journaling",
    description: "Track and reflect on your emotions daily.",
    difficulty: "Medium",
    path: "/reflection",
    icon: <BookOpen className="w-8 h-8 text-white" />,
    color: "from-pink-400 to-pink-600",
  },
  {
    title: "Empathy Game",
    description: "Improve empathy by engaging with others’ perspectives.",
    difficulty: "Medium",
    path: "/empathy",
    icon: <Smile className="w-8 h-8 text-white" />,
    color: "from-yellow-400 to-yellow-600",
  },
  {
    title: "Goal Tracker",
    description: "Set and track personal emotional growth goals.",
    difficulty: "Medium",
    path: "/goal-tracker",
    icon: <Target className="w-8 h-8 text-white" />,
    color: "from-indigo-400 to-indigo-600",
  },
  {
    title: "Memory Game",
    description: "Challenge your focus and memory skills.",
    difficulty: "Medium",
    path: "/memory",
    icon: <Brain className="w-8 h-8 text-white" />,
    color: "from-blue-400 to-blue-600",
  },
  {
    title: "Mindfulness Quiz",
    description: "Deepen awareness through fun quizzes.",
    difficulty: "Easy",
    path: "/mindfulness",
    icon: <Flower className="w-8 h-8 text-white" />,
    color: "from-teal-400 to-teal-600",
  },
  {
    title: "Motivation Game",
    description: "Boost motivation with interactive challenges.",
    difficulty: "Medium",
    path: "/motivation",
    icon: <Rocket className="w-8 h-8 text-white" />,
    color: "from-red-400 to-red-600",
  },
  {
    title: "Social Game",
    description: "Enhance social skills in fun, gamified ways.",
    difficulty: "Hard",
    path: "/social",
    icon: <Users className="w-8 h-8 text-white" />,
    color: "from-purple-400 to-purple-600",
  },
];

const ExercisesPage = () => {
  const { dbUser } = useDBUser();
  return (
    <>
      <div className="max-w-5xl mx-auto my-10 px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          {dbUser?.eqLevel ? (
            <p>
              {" "}
              🌟 Recommended Exercises for{" "}
              <span className="text-teal-600">'{dbUser?.eqLevel}' EQ</span>{" "}
            </p>
          ) : (
            <p>Please take the EQ Assessment for better suggestions</p>
          )}
        </h2>

        {exercises.length === 0 ? (
          <p className="text-gray-600 text-center">
            No exercises available for this EQ level.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exercises.map((exercise, index) => (
              <Link
                to={exercise.path}
                key={index}
                className={`rounded-xl shadow-lg p-6 flex flex-col items-center justify-between text-center 
                bg-gradient-to-br ${exercise.color} transform hover:scale-105 transition-transform duration-300`}
              >
                <div className="mb-4">{exercise.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {exercise.title}
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  {exercise.description}
                </p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium bg-white/30 text-white`}
                >
                  {exercise.difficulty}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ExercisesPage;

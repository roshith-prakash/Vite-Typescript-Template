import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { axiosInstance } from "@/utils/axiosInstance";
import toast from "react-hot-toast";
import { useDBUser } from "@/context/UserContext";

const QUESTIONS = [
  {
    domain: "Self-Awareness",
    text: `I am aware of my emotions throughout the day.`,
  },
  { domain: "Self-Regulation", text: `I can calm myself down when I'm upset.` },
  { domain: "Empathy", text: `I can identify what other people are feeling.` },
  {
    domain: "Social Skills",
    text: `I adapt my behavior to social situations.`,
  },
  { domain: "Motivation", text: `I stay motivated even after setbacks.` },
  {
    domain: "Reflection",
    text: `I reflect on my emotions to learn from them.`,
  },
  { domain: "Expression", text: `I can express my feelings clearly.` },
  { domain: "Impulse Control", text: `I control impulses when pressured.` },
];

export default function EQTest() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const { dbUser } = useDBUser();
  const navigate = useNavigate();

  const submitAnswers = async () => {
    if (answers.length !== QUESTIONS.length) {
      toast.error("Please answer all questions before submitting.");
      return;
    }

    setLoading(true);
    axiosInstance
      .post("/eq/addEQ", { answers, firebaseUID: dbUser?.firebaseUID })
      .then((res) => {
        console.log(res.data);
        setLoading(false);
        navigate("/profile");
      })
      .catch((err) => {
        toast.error("Failed to submit. Please try again.");
        console.error(err);
        setLoading(false);
      });
  };

  const setAnswerForQuestion = (index: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto p-6 md:p-10 bg-white shadow-lg rounded-2xl"
    >
      <h2 className="text-3xl font-bold mb-2 text-gray-800">
        Complete Your EQ Questionnaire
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Rate each item from 1 (least likely) to 5 (most likely). Your responses
        help us analyze your emotional intelligence. Be Honest - we're here to
        help!
      </p>

      {/* Optional: Progress Bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
        <div
          className="h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
          style={{
            width: `${
              (answers.filter((a) => a > 0).length / QUESTIONS.length) * 100
            }%`,
          }}
        ></div>
      </div>

      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {QUESTIONS.map((q, idx) => (
            <div
              key={idx}
              className="p-5 border border-gray-200 rounded-2xl shadow hover:shadow-xl transition-all duration-300"
            >
              <div className="font-semibold text-lg mb-1 text-gray-700">
                {q.domain}
              </div>
              <div className="text-gray-500 mb-3">{q.text}</div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = answers[idx] === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setAnswerForQuestion(idx, n)}
                      className={`px-4 py-2 rounded-full border transition-colors duration-200 font-semibold
                        ${
                          active
                            ? "bg-blue-500 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }
                      `}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={submitAnswers}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit & View Results"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

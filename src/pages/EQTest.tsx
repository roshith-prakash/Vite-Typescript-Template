import { useState } from "react";
import { motion } from "framer-motion";
import { axiosInstance } from "@/utils/axiosInstance";

const QUESTIONS = [
  "I am aware of my emotions throughout the day.",
  "I can control my impulses when upset.",
  "I can identify what other people are feeling.",
  "I handle stressful situations calmly.",
  "I reflect on my emotions to learn from them.",
  "I can express my feelings clearly to others.",
  "I can adapt my behavior based on social cues.",
  "I often take perspective of others.",
  "I manage setbacks without losing motivation.",
  "I practice techniques to regulate my mood.",
];

export default function EQTest() {
  const [answers, setAnswers] = useState<number[]>(
    Array(QUESTIONS.length).fill(3)
  );
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  function setAnswer(i: number, v: number) {
    const copy = [...answers];
    copy[i] = v;
    setAnswers(copy);
  }

  async function submitAll() {
    setLoading(true);

    try {
      const result = await axiosInstance.post("/eq/update-eq", { answers });
      console.log(result.data);
    } catch {
      setLoading(false);
    }
  }

  const progress = Math.round((index / QUESTIONS.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">EQ Questionnaire</h2>
          <p className="text-sm text-gray-500">
            Quick {QUESTIONS.length}-question test. Be honest.
          </p>
        </div>
        <div className="w-48">
          <div className="small text-gray-500 mb-1">Progress</div>
          <div className="progress">
            <i style={{ width: `${progress}%` }}></i>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="border p-4 rounded-lg"
        >
          <div className="font-semibold mb-2">
            {index + 1}. {QUESTIONS[index]}
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => {
              const active = answers[index] === n;
              return (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  key={n}
                  onClick={() => setAnswer(index, n)}
                  className={`radio-pill ${active ? "radio-active" : ""}`}
                >
                  {n}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            Question {index + 1} / {QUESTIONS.length}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="btn border"
            >
              Back
            </button>
            {index < QUESTIONS.length - 1 ? (
              <button
                onClick={() =>
                  setIndex((i) => Math.min(QUESTIONS.length - 1, i + 1))
                }
                className="btn gradient-btn"
              >
                Next
              </button>
            ) : (
              <button
                onClick={submitAll}
                className="btn gradient-btn"
                disabled={loading}
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

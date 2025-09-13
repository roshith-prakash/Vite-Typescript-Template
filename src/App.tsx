import {
  EditProfile,
  Landing,
  Login,
  Onboarding,
  Signout,
  Signup,
} from "./pages";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { axiosInstance } from "./utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import ForgotPassword from "./pages/ForgotPassword";
import AuthAction from "./pages/AuthAction";
import { Footer, Navbar } from "./components";
import Profile from "./pages/Profile";
import EQTest from "./pages/EQTest";
import toast, { Toaster } from "react-hot-toast";
import Protector from "./components/Protector";
import EmotionalCoach from "./pages/EmotionalCoach";
import { useDBUser } from "./context/UserContext";
import AlertModal from "./components/reuseit/AlertModal";
import { useEffect, useState } from "react";
import Notes from "./pages/Notes";
import Note from "./pages/Note";
import CounsellorDashboard from "./pages/CounsellorLandingPage";
import WellnessOrganizerDashboard from "./pages/WellnessOrganizer";
import Chatroom from "./pages/ChatRoom";
import HighEQUsers from "./pages/HighEQUsers";
import ExercisesPage from "./pages/Exercises";
import BreathingExercisePage from "./components/BreathingExercise";
import EmpathyGame from "./components/EmpathyGame";
import MemoryGame from "./components/MemoryGame";
import MindfulnessQuiz from "./components/MindfulnessQuiz";
import MotivationGame from "./components/MotivationGame";
import ReflectionGame from "./components/ReflectionGame";
import SocialGame from "./components/SocialGame";
import GoalTracker from "./components/GoalTracker";
import Dashboard from "./pages/Dashboard";
import { useAuthStore } from "./store/authStore";
import { MentorshipMatching } from "./pages/MentorshipMatching";
import { CrisisSupport } from "./pages/CrisisSupport";
import { WellnessChallenges } from "./pages/WellnessChallenges";
import { TeamCollaboration } from "./pages/TeamCollaboration";

const moods = [
  { id: 1, label: "Stressed", emoji: "😣", value: 1 },
  { id: 2, label: "Sad", emoji: "😔", value: 2 },
  { id: 3, label: "Neutral", emoji: "😐", value: 3 },
  { id: 4, label: "Happy", emoji: "😊", value: 4 },
  { id: 5, label: "Relaxed", emoji: "😌", value: 5 },
];

function App() {
  // Check if server is active / keep server active
  const { data, isLoading } = useQuery({
    queryKey: ["check"],
    queryFn: () => {
      return axiosInstance.get("/");
    },
    refetchInterval: 60000,
    refetchIntervalInBackground: true,
    retry: 10,
  });

  const { dbUser } = useDBUser();

  // Check if user has logged mood for the day
  const { data: mood, isLoading: loadingMood } = useQuery({
    queryKey: ["checkMoodAdded"],
    queryFn: () => {
      return axiosInstance.post("/eq/check-if-mood-exists", {
        firebaseUID: dbUser?.firebaseUID,
      });
    },
    refetchInterval: 60000,
    refetchIntervalInBackground: true,
    retry: 10,
    enabled: !!dbUser?.firebaseUID,
  });

  const [open, setOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number>(0);

  console.log(data, isLoading);

  const handleSubmit = () => {
    if (selectedMood !== 0) {
      const moodObject = moods.find((m) => m.value === selectedMood);

      axiosInstance
        .post("/eq/add-mood", {
          mood: moodObject?.label,
          moodValue: moodObject?.value,
          firebaseUID: dbUser?.firebaseUID,
        })
        .then(() => {
          setOpen(false);
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to log mood. Please try again.");
        });
    }
  };

  useEffect(() => {
    if (mood?.data?.moodAdded == false && !loadingMood) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [mood?.data]);

  console.log("Mood:", mood);

  const { isAuthenticated } = useAuthStore();

  console.log(
    "App rendering, isAuthenticated:",
    isAuthenticated,
    "isLoading:",
    isLoading
  );

  return (
    <div className="min-h-screen font-main flex flex-col dark:bg-darkbg dark:text-darkmodetext">
      <BrowserRouter>
        <Navbar />
        <Toaster />
        <main className="flex-1">
          {dbUser && (
            <AlertModal isOpen={open} onClose={() => setOpen(false)}>
              <div className="flex flex-col items-center gap-4 p-4 rounded-2xl max-w-md mx-auto">
                <h2 className="text-xl font-semibold">
                  How are you feeling today?
                </h2>

                <p className="text-center text-sm mb-4">
                  Let's jot down how we felt!
                </p>

                <div className="flex gap-4">
                  {moods.map((mood) => (
                    <button
                      key={mood.id}
                      onClick={() => setSelectedMood(mood.value)}
                      className={`flex w-20 cursor-pointer flex-col items-center text-2xl p-2 rounded-lg transition ${
                        selectedMood === mood.value
                          ? "bg-blue-200 scale-110"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      <span>{mood.emoji}</span>
                      <span className="text-sm">{mood.label}</span>
                    </button>
                  ))}
                </div>

                <button
                  disabled={selectedMood === 0}
                  onClick={handleSubmit}
                  className="px-6 cursor-pointer py-2 mt-5 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
                >
                  Log my Mood!
                </button>
              </div>
            </AlertModal>
          )}

          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/signout" element={<Signout />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/auth-action" element={<AuthAction />} />
            <Route path="/counsellor" element={<CounsellorDashboard />} />
            <Route
              path="/wellness-organizer"
              element={<WellnessOrganizerDashboard />}
            />

            <Route
              path="/profile"
              element={
                <Protector>
                  <Profile />
                </Protector>
              }
            />

            <Route
              path="/edit-profile"
              element={
                <Protector>
                  <EditProfile />
                </Protector>
              }
            />

            <Route
              path="/eq-test"
              element={
                <Protector>
                  <EQTest />
                </Protector>
              }
            />

            <Route
              path="/emotional-coach"
              element={
                <Protector>
                  <EmotionalCoach />
                </Protector>
              }
            />

            {/* View all your notes */}
            <Route
              path="/journal"
              element={
                <Protector>
                  <Notes />
                </Protector>
              }
            />

            {/* Displays a note (Allows to edit if you're the note owner) */}
            <Route
              path="/journal/:noteId"
              element={
                <Protector>
                  <Note />
                </Protector>
              }
            />

            <Route
              path="/chat"
              element={
                <Protector>
                  <Chatroom />
                </Protector>
              }
            />
            <Route
              path="/room"
              element={
                <Protector>
                  <HighEQUsers />
                </Protector>
              }
            />

            <Route
              path="/exercises"
              element={
                <Protector>
                  <ExercisesPage />
                </Protector>
              }
            />

            <Route
              path="/breathing"
              element={
                <Protector>
                  <BreathingExercisePage />
                </Protector>
              }
            />
            <Route
              path="/empathy"
              element={
                <Protector>
                  <EmpathyGame />
                </Protector>
              }
            />
            <Route
              path="/goal-tracker"
              element={
                <Protector>
                  <GoalTracker />
                </Protector>
              }
            />
            <Route
              path="/memory"
              element={
                <Protector>
                  <MemoryGame />
                </Protector>
              }
            />
            <Route
              path="/mindfulness"
              element={
                <Protector>
                  <MindfulnessQuiz />
                </Protector>
              }
            />
            <Route
              path="/motivation"
              element={
                <Protector>
                  <MotivationGame />
                </Protector>
              }
            />
            <Route
              path="/reflection"
              element={
                <Protector>
                  <ReflectionGame />
                </Protector>
              }
            />
            <Route
              path="/social"
              element={
                <Protector>
                  <SocialGame />
                </Protector>
              }
            />

            <Route
              path="/dashboard"
              element={
                <Protector>
                  <Dashboard />
                </Protector>
              }
            />

            <Route
              path="/mentorship"
              element={
                <Protector>
                  <MentorshipMatching />
                </Protector>
              }
            />
            <Route
              path="/crisis"
              element={
                <Protector>
                  <CrisisSupport />
                </Protector>
              }
            />
            <Route
              path="/challenges"
              element={
                <Protector>
                  <WellnessChallenges />
                </Protector>
              }
            />
            <Route
              path="/teams"
              element={
                <Protector>
                  <TeamCollaboration />
                </Protector>
              }
            />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

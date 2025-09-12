import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Target, Newspaper, PlusCircle, PieChart } from "lucide-react";
import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const participationData = [
  { name: "Active", value: 45 },
  { name: "Completed", value: 30 },
  { name: "Not Started", value: 25 },
];

const COLORS = ["#4CAF50", "#2196F3", "#FFC107"];

export default function WellnessOrganizerDashboard() {
  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">
          Wellness Organizer Dashboard
        </h1>
        <Button className="rounded-2xl shadow-md">Logout</Button>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Active Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Active Challenges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="p-3 rounded-lg bg-green-50 flex justify-between">
                  <span>🌿 7-Day Meditation Challenge</span>
                  <span className="text-sm text-gray-500">62 participants</span>
                </li>
                <li className="p-3 rounded-lg bg-green-50 flex justify-between">
                  <span>🚶 10,000 Steps Daily</span>
                  <span className="text-sm text-gray-500">89 participants</span>
                </li>
                <li className="p-3 rounded-lg bg-green-50 flex justify-between">
                  <span>📖 Daily Journaling</span>
                  <span className="text-sm text-gray-500">47 participants</span>
                </li>
              </ul>
              <Button className="mt-4 w-full rounded-xl">
                View All Challenges
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Create Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="shadow-lg rounded-2xl border-dashed border-2 border-green-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <PlusCircle className="h-5 w-5" />
                Create New Challenge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-3">
                Inspire your community by launching a new wellness challenge.
              </p>
              <Button className="w-full rounded-xl bg-green-600 hover:bg-green-700">
                + Start Challenge
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Participation Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-blue-600" />
                Participation Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={participationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                      label
                    >
                      {participationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
              <Button className="mt-4 w-full rounded-xl">View Insights</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Community Updates */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-2 xl:col-span-3"
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-purple-600" />
                Community Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="p-3 bg-purple-50 rounded-lg">
                  🌟 Anna shared her progress: *“Day 5 of meditation done,
                  feeling calmer already!”*
                </li>
                <li className="p-3 bg-purple-50 rounded-lg">
                  💬 Community Q&A scheduled for Friday evening.
                </li>
                <li className="p-3 bg-purple-50 rounded-lg">
                  🏆 Raj completed the *10,000 Steps Daily* challenge!
                </li>
              </ul>
              <Button className="mt-4 w-full rounded-xl">Post an Update</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

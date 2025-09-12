import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, BarChart3, FileText } from "lucide-react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const moodData = [
  { day: "Mon", avgMood: 3.2 },
  { day: "Tue", avgMood: 2.8 },
  { day: "Wed", avgMood: 3.6 },
  { day: "Thu", avgMood: 4.1 },
  { day: "Fri", avgMood: 3.9 },
  { day: "Sat", avgMood: 4.3 },
  { day: "Sun", avgMood: 3.7 },
];

export default function CounsellorDashboard() {
  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">
          Counsellor Dashboard
        </h1>
        <Button className="rounded-2xl shadow-md">Logout</Button>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Upcoming Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                Upcoming Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="p-3 rounded-lg bg-blue-50 flex justify-between">
                  <span>John Doe – Stress Management</span>
                  <span className="text-sm text-gray-500">10:00 AM</span>
                </li>
                <li className="p-3 rounded-lg bg-blue-50 flex justify-between">
                  <span>Sarah Lee – Anxiety Check-in</span>
                  <span className="text-sm text-gray-500">1:30 PM</span>
                </li>
                <li className="p-3 rounded-lg bg-blue-50 flex justify-between">
                  <span>Alex Kim – Mood Tracking Review</span>
                  <span className="text-sm text-gray-500">4:00 PM</span>
                </li>
              </ul>
              <Button className="mt-4 w-full rounded-xl">
                View Full Schedule
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Clients Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-500" />
                My Clients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Active Clients</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending Requests</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Average Weekly Check-ins</span>
                  <span className="font-semibold">27</span>
                </div>
              </div>
              <Button className="mt-4 w-full rounded-xl">Manage Clients</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Mood Analytics with Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-purple-500" />
                Mood Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="avgMood"
                      stroke="#7C3AED"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <Button className="mt-4 w-full rounded-xl">
                View Detailed Report
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Shared Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-2 xl:col-span-3"
        >
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-orange-500" />
                Shared Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="p-3 bg-orange-50 rounded-lg flex justify-between">
                  <span>Mindfulness Guide.pdf</span>
                  <Button size="sm" variant="outline">
                    Open
                  </Button>
                </li>
                <li className="p-3 bg-orange-50 rounded-lg flex justify-between">
                  <span>Stress Relief Exercises.docx</span>
                  <Button size="sm" variant="outline">
                    Open
                  </Button>
                </li>
                <li className="p-3 bg-orange-50 rounded-lg flex justify-between">
                  <span>Sleep Hygiene Tips.pdf</span>
                  <Button size="sm" variant="outline">
                    Open
                  </Button>
                </li>
              </ul>
              <Button className="mt-4 w-full rounded-xl">
                Upload New Resource
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

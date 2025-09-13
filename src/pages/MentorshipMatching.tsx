import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MessageCircle, Calendar, Award } from "lucide-react";

interface Mentor {
  id: string;
  name: string;
  role: string;
  experience: number;
  rating: number;
  specialties: string[];
  bio: string;
  avatar: string;
  compatibilityScore: number;
  availability: string;
  languages: string[];
}

const mockMentors: Mentor[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Senior Counselor",
    experience: 8,
    rating: 4.9,
    specialties: [
      "Anxiety Management",
      "Work-Life Balance",
      "Leadership Development",
    ],
    bio: "Passionate about helping individuals develop emotional intelligence and build meaningful relationships.",
    avatar: "SJ",
    compatibilityScore: 95,
    availability: "Mon-Fri 9AM-5PM",
    languages: ["English", "Spanish"],
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Wellness Coach",
    experience: 6,
    rating: 4.8,
    specialties: ["Stress Management", "Mindfulness", "Team Building"],
    bio: "Specialized in corporate wellness and team dynamics. Focus on practical emotional intelligence tools.",
    avatar: "MC",
    compatibilityScore: 88,
    availability: "Tue-Thu 2PM-8PM",
    languages: ["English", "Mandarin"],
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    role: "Clinical Psychologist",
    experience: 12,
    rating: 4.9,
    specialties: ["Trauma Recovery", "Emotional Regulation", "Crisis Support"],
    bio: "Experienced in helping individuals overcome emotional challenges and build resilience.",
    avatar: "ER",
    compatibilityScore: 92,
    availability: "Mon-Wed-Fri 10AM-4PM",
    languages: ["English", "Spanish", "French"],
  },
];

export const MentorshipMatching: React.FC = () => {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [filter, setFilter] = useState("all");

  const filteredMentors = mockMentors.filter((mentor) => {
    if (filter === "all") return true;
    return mentor.specialties.some((specialty) =>
      specialty.toLowerCase().includes(filter.toLowerCase())
    );
  });

  const handleRequestMentorship = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    // In real app, this would trigger a mentorship request
    console.log("Requesting mentorship with:", mentor.name);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Find Your Mentor
        </h1>
        <p className="text-gray-600">
          Connect with experienced mentors who can guide your emotional
          intelligence journey
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            "all",
            "anxiety",
            "stress",
            "leadership",
            "mindfulness",
            "crisis",
          ].map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === filterOption
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
              }`}
            >
              {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor) => (
          <Card key={mentor.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {mentor.avatar}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{mentor.name}</CardTitle>
                    <p className="text-sm text-gray-600">{mentor.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current mr-1" />
                    <span className="text-sm font-medium">{mentor.rating}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {mentor.experience} years exp
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{mentor.bio}</p>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                  Specialties
                </h4>
                <div className="flex flex-wrap gap-1">
                  {mentor.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                  Compatibility
                </h4>
                <div className="flex items-center">
                  <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${mentor.compatibilityScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {mentor.compatibilityScore}%
                  </span>
                </div>
              </div>

              <div className="mb-4 text-sm text-gray-600">
                <div className="flex items-center mb-1">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{mentor.availability}</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 mr-2" />
                  <span>{mentor.languages.join(", ")}</span>
                </div>
              </div>

              <Button
                onClick={() => handleRequestMentorship(mentor)}
                className="w-full"
                variant="outline"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Request Mentorship
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Mentor Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Request Mentorship</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-xl mx-auto mb-4">
                  {selectedMentor.avatar}
                </div>
                <h3 className="text-lg font-semibold">{selectedMentor.name}</h3>
                <p className="text-gray-600">{selectedMentor.role}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What would you like to work on?
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe your goals and what you hope to achieve..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred meeting time
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                    <option>Morning (9AM-12PM)</option>
                    <option>Afternoon (12PM-5PM)</option>
                    <option>Evening (5PM-8PM)</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  onClick={() => setSelectedMentor(null)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    // Handle mentorship request
                    setSelectedMentor(null);
                  }}
                  className="flex-1"
                >
                  Send Request
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

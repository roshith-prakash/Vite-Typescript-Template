import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Calendar, Target, Clock, Star } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: "individual" | "team" | "community";
  duration: number;
  startDate: Date;
  endDate: Date;
  requirements: string[];
  rewards: string[];
  participants: number;
  maxParticipants?: number;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  isActive: boolean;
  progress?: number;
  isJoined?: boolean;
}

const mockChallenges: Challenge[] = [
  {
    id: "1",
    title: "30-Day Mindfulness Journey",
    description:
      "Practice daily mindfulness meditation and track your emotional well-being",
    type: "individual",
    duration: 30,
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-01-31"),
    requirements: [
      "Daily 10-minute meditation",
      "Mood tracking",
      "Reflection journal",
    ],
    rewards: ["Mindfulness badge", "Wellness points", "Certificate"],
    participants: 245,
    difficulty: "easy",
    category: "Mindfulness",
    isActive: true,
    progress: 65,
    isJoined: true,
  },
  {
    id: "2",
    title: "Team EQ Building",
    description:
      "Work with your team to improve emotional intelligence and collaboration",
    type: "team",
    duration: 14,
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-01-29"),
    requirements: [
      "Weekly team check-ins",
      "EQ assessments",
      "Collaborative exercises",
    ],
    rewards: [
      "Team achievement badge",
      "Group wellness points",
      "Team certificate",
    ],
    participants: 12,
    maxParticipants: 20,
    difficulty: "medium",
    category: "Team Building",
    isActive: true,
    progress: 30,
    isJoined: false,
  },
  {
    id: "3",
    title: "Community Gratitude Challenge",
    description:
      "Share daily gratitude and connect with others in the community",
    type: "community",
    duration: 21,
    startDate: new Date("2024-01-10"),
    endDate: new Date("2024-01-31"),
    requirements: [
      "Daily gratitude posts",
      "Community interactions",
      "Support others",
    ],
    rewards: [
      "Community champion badge",
      "Special recognition",
      "Wellness points",
    ],
    participants: 1200,
    difficulty: "easy",
    category: "Gratitude",
    isActive: true,
    progress: 0,
    isJoined: false,
  },
];

const names = ["Alice", "Bob", "Charlie", "Diana", "Ethan"];

export const WellnessChallenges: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);

  const filters = [
    { key: "all", label: "All Challenges" },
    { key: "individual", label: "Individual" },
    { key: "team", label: "Team" },
    { key: "community", label: "Community" },
    { key: "active", label: "Active" },
    { key: "joined", label: "My Challenges" },
  ];

  const filteredChallenges = challenges.filter((challenge) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter === "active") return challenge.isActive;
    if (selectedFilter === "joined") return challenge.isJoined;
    return challenge.type === selectedFilter;
  });

  const handleJoinChallenge = (challengeId: string) => {
    setChallenges((prev) =>
      prev.map((challenge) =>
        challenge.id === challengeId
          ? {
              ...challenge,
              isJoined: true,
              participants: challenge.participants + 1,
            }
          : challenge
      )
    );
  };

  const handleLeaveChallenge = (challengeId: string) => {
    setChallenges((prev) =>
      prev.map((challenge) =>
        challenge.id === challengeId
          ? {
              ...challenge,
              isJoined: false,
              participants: challenge.participants - 1,
            }
          : challenge
      )
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "individual":
        return Target;
      case "team":
        return Users;
      case "community":
        return Trophy;
      default:
        return Target;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDaysRemaining = (endDate: Date) => {
    const now = new Date();
    const diffTime = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Wellness Challenges
        </h1>
        <p className="text-gray-600">
          Join challenges to build healthy habits and connect with others on
          their wellness journey
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedFilter === filter.key
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChallenges.map((challenge) => {
          const TypeIcon = getTypeIcon(challenge.type);
          const daysRemaining = getDaysRemaining(challenge.endDate);

          return (
            <Card
              key={challenge.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                      <TypeIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">
                        {challenge.title}
                      </CardTitle>
                      <p className="text-sm text-gray-600 capitalize">
                        {challenge.type}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                      challenge.difficulty
                    )}`}
                  >
                    {challenge.difficulty}
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>
                    {formatDate(challenge.startDate)} -{" "}
                    {formatDate(challenge.endDate)}
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-500">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{challenge.participants} participants</span>
                  {challenge.maxParticipants && (
                    <span className="ml-1">/ {challenge.maxParticipants}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  {challenge.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Requirements
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {challenge.requirements.map((req, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Rewards
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {challenge.rewards.map((reward, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs"
                      >
                        {reward}
                      </span>
                    ))}
                  </div>
                </div>

                {challenge.isJoined && challenge.progress !== undefined && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{challenge.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {daysRemaining > 0 ? (
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{daysRemaining} days left</span>
                      </div>
                    ) : (
                      <span className="text-red-500">Ended</span>
                    )}
                  </div>

                  {challenge.isJoined ? (
                    <Button
                      onClick={() => handleLeaveChallenge(challenge.id)}
                      variant="outline"
                      size="sm"
                    >
                      Leave
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleJoinChallenge(challenge.id)}
                      size="sm"
                      disabled={
                        !challenge.isActive ||
                        (challenge.maxParticipants &&
                          challenge.participants >=
                            challenge.maxParticipants) ||
                        false
                      }
                    >
                      Join Challenge
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Leaderboard Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
            Community Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {names.map((name, index) => (
              <div
                key={name}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                    <span className="text-sm font-semibold text-gray-600">
                      #{index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{name}</p>
                    <p className="text-sm text-gray-500">
                      {Math.floor(Math.random() * 5000) + 1000} points
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-yellow-500">
                  <Star className="h-4 w-4 fill-current mr-1" />
                  <span className="text-sm font-medium">
                    {(4.0 + Math.random()).toFixed(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

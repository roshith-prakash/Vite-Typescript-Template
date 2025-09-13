import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Plus,
  MessageCircle,
  Target,
  TrendingUp,
  UserPlus,
  Settings,
  CheckCircle,
} from "lucide-react";

interface Team {
  id: string;
  name: string;
  description: string;
  members: TeamMember[];
  createdBy: string;
  createdAt: Date;
  goals: string[];
  challenges: string[];
  isJoined: boolean;
  memberCount: number;
  maxMembers: number;
}

interface TeamMember {
  id: string;
  name: string;
  role: "leader" | "member";
  avatar: string;
  lastActive: Date;
  contribution: number;
}

interface TeamActivity {
  id: string;
  type: "mood_share" | "goal_achieved" | "challenge_completed" | "message";
  user: string;
  content: string;
  timestamp: Date;
  likes: number;
}

const mockTeams: Team[] = [
  {
    id: "1",
    name: "Mindfulness Masters",
    description:
      "A team focused on building mindfulness practices and emotional awareness",
    members: [
      {
        id: "1",
        name: "Sarah Johnson",
        role: "leader",
        avatar: "SJ",
        lastActive: new Date(),
        contribution: 95,
      },
      {
        id: "2",
        name: "Mike Chen",
        role: "member",
        avatar: "MC",
        lastActive: new Date(),
        contribution: 87,
      },
      {
        id: "3",
        name: "Emily Davis",
        role: "member",
        avatar: "ED",
        lastActive: new Date(),
        contribution: 92,
      },
    ],
    createdBy: "Sarah Johnson",
    createdAt: new Date("2024-01-01"),
    goals: [
      "Daily meditation practice",
      "Weekly team check-ins",
      "Monthly reflection sessions",
    ],
    challenges: ["30-Day Mindfulness Journey", "Team EQ Building"],
    isJoined: true,
    memberCount: 3,
    maxMembers: 10,
  },
  {
    id: "2",
    name: "Stress Busters",
    description:
      "Supporting each other through stress management and work-life balance",
    members: [
      {
        id: "4",
        name: "Alex Rodriguez",
        role: "leader",
        avatar: "AR",
        lastActive: new Date(),
        contribution: 90,
      },
      {
        id: "5",
        name: "Lisa Wang",
        role: "member",
        avatar: "LW",
        lastActive: new Date(),
        contribution: 85,
      },
    ],
    createdBy: "Alex Rodriguez",
    createdAt: new Date("2024-01-10"),
    goals: ["Stress reduction techniques", "Work-life balance", "Peer support"],
    challenges: ["Team EQ Building"],
    isJoined: false,
    memberCount: 2,
    maxMembers: 8,
  },
];

const mockActivities: TeamActivity[] = [
  {
    id: "1",
    type: "mood_share",
    user: "Sarah Johnson",
    content:
      "Shared today's mood: Feeling grateful and peaceful after morning meditation",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 5,
  },
  {
    id: "2",
    type: "goal_achieved",
    user: "Mike Chen",
    content: "Completed 7-day meditation streak! 🧘‍♂️",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 8,
  },
  {
    id: "3",
    type: "challenge_completed",
    user: "Emily Davis",
    content: "Finished the mindfulness challenge with 100% completion rate!",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 12,
  },
];

export const TeamCollaboration: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [showCreateTeam, setShowCreateTeam] = useState(false);

  const handleJoinTeam = (teamId: string) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? { ...team, isJoined: true, memberCount: team.memberCount + 1 }
          : team
      )
    );
  };

  const handleLeaveTeam = (teamId: string) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? { ...team, isJoined: false, memberCount: team.memberCount - 1 }
          : team
      )
    );
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "mood_share":
        return MessageCircle;
      case "goal_achieved":
        return CheckCircle;
      case "challenge_completed":
        return Target;
      case "message":
        return MessageCircle;
      default:
        return MessageCircle;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Team Collaboration
            </h1>
            <p className="text-gray-600">
              Join teams to collaborate on wellness goals and support each
              other's growth
            </p>
          </div>
          <Button onClick={() => setShowCreateTeam(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Team
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Teams List */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">My Teams</h2>
          <div className="space-y-4">
            {teams.map((team) => (
              <Card
                key={team.id}
                className={`cursor-pointer transition-all ${
                  selectedTeam?.id === team.id
                    ? "ring-2 ring-blue-500"
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedTeam(team)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {team.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {team.description}
                      </p>
                    </div>
                    {team.isJoined && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        Joined
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>
                        {team.memberCount}/{team.maxMembers} members
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Target className="h-4 w-4 mr-1" />
                      <span>{team.challenges.length} challenges</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    {team.isJoined ? (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLeaveTeam(team.id);
                        }}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        Leave
                      </Button>
                    ) : (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleJoinTeam(team.id);
                        }}
                        size="sm"
                        className="flex-1"
                        disabled={team.memberCount >= team.maxMembers}
                      >
                        Join
                      </Button>
                    )}
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTeam(team);
                      }}
                      variant="outline"
                      size="sm"
                    >
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Details & Activity */}
        <div className="lg:col-span-2">
          {selectedTeam ? (
            <div className="space-y-6">
              {/* Team Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl">
                        {selectedTeam.name}
                      </CardTitle>
                      <p className="text-gray-600 mt-1">
                        {selectedTeam.description}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </Button>
                      <Button variant="outline" size="sm">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Invite
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedTeam.memberCount}
                      </div>
                      <div className="text-sm text-gray-500">Members</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedTeam.challenges.length}
                      </div>
                      <div className="text-sm text-gray-500">
                        Active Challenges
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedTeam.goals.length}
                      </div>
                      <div className="text-sm text-gray-500">Goals</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Team Goals */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-500" />
                    Team Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedTeam.goals.map((goal, index) => (
                      <div
                        key={index}
                        className="flex items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-sm text-gray-700">{goal}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Team Members */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-green-500" />
                    Team Members
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedTeam.members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                            {member.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {member.name}
                            </p>
                            <p className="text-sm text-gray-500 capitalize">
                              {member.role}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {member.contribution}%
                          </div>
                          <div className="text-xs text-gray-500">
                            Contribution
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2 text-purple-500" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockActivities.map((activity) => {
                      const ActivityIcon = getActivityIcon(activity.type);
                      return (
                        <div
                          key={activity.id}
                          className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <ActivityIcon className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-gray-900">
                                {activity.user}
                              </p>
                              <span className="text-xs text-gray-500">
                                {formatTimeAgo(activity.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              {activity.content}
                            </p>
                            <div className="flex items-center mt-2">
                              <button className="flex items-center text-xs text-gray-500 hover:text-blue-600">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                {activity.likes} likes
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a Team
                </h3>
                <p className="text-gray-500">
                  Choose a team from the list to view details and activities
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Create Team Modal */}
      {showCreateTeam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Create New Team</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Team Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter team name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe your team's purpose and goals"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Members
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                    <option value="5">5 members</option>
                    <option value="10">10 members</option>
                    <option value="20">20 members</option>
                    <option value="50">50 members</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  onClick={() => setShowCreateTeam(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    // Handle team creation
                    setShowCreateTeam(false);
                  }}
                  className="flex-1"
                >
                  Create Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

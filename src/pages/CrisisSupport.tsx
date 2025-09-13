import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Phone,
  MessageCircle,
  Globe,
  Clock,
  Heart,
  Shield,
  AlertTriangle,
  BookOpen,
} from "lucide-react";

interface CrisisResource {
  id: string;
  title: string;
  type: "hotline" | "chat" | "text" | "app" | "website";
  contact: string;
  description: string;
  availability: string;
  languages: string[];
  categories: string[];
  isEmergency: boolean;
}

const crisisResources: CrisisResource[] = [
  {
    id: "1",
    title: "National Suicide Prevention Lifeline",
    type: "hotline",
    contact: "988",
    description:
      "24/7 crisis support for anyone in emotional distress or suicidal crisis",
    availability: "24/7",
    languages: ["English", "Spanish"],
    categories: ["Suicide Prevention", "Crisis Support"],
    isEmergency: true,
  },
  {
    id: "2",
    title: "Crisis Text Line",
    type: "text",
    contact: "Text HOME to 741741",
    description: "Free, 24/7 crisis support via text message",
    availability: "24/7",
    languages: ["English"],
    categories: ["Crisis Support", "Text Support"],
    isEmergency: true,
  },
  {
    id: "3",
    title: "National Alliance on Mental Illness (NAMI)",
    type: "hotline",
    contact: "1-800-950-NAMI (6264)",
    description:
      "Information, referrals, and support for mental health conditions",
    availability: "Mon-Fri 10AM-6PM ET",
    languages: ["English", "Spanish"],
    categories: ["Mental Health", "Support Groups"],
    isEmergency: false,
  },
  {
    id: "4",
    title: "BetterHelp Online Therapy",
    type: "website",
    contact: "betterhelp.com",
    description: "Professional online therapy and counseling services",
    availability: "24/7",
    languages: ["English", "Spanish", "French"],
    categories: ["Therapy", "Counseling"],
    isEmergency: false,
  },
  {
    id: "5",
    title: "7 Cups",
    type: "chat",
    contact: "7cups.com",
    description:
      "Free emotional support through online chat with trained listeners",
    availability: "24/7",
    languages: ["English", "Spanish", "French", "German"],
    categories: ["Peer Support", "Chat Support"],
    isEmergency: false,
  },
  {
    id: "6",
    title: "Headspace App",
    type: "app",
    contact: "Download from app store",
    description: "Meditation and mindfulness app with crisis support features",
    availability: "24/7",
    languages: ["English", "Spanish", "French", "German"],
    categories: ["Mindfulness", "Meditation"],
    isEmergency: false,
  },
];

export const CrisisSupport: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showEmergencyOnly, setShowEmergencyOnly] = useState(false);

  const categories = [
    "all",
    "Suicide Prevention",
    "Crisis Support",
    "Mental Health",
    "Therapy",
    "Peer Support",
    "Mindfulness",
  ];

  const filteredResources = crisisResources.filter((resource) => {
    if (showEmergencyOnly && !resource.isEmergency) return false;
    if (
      selectedCategory !== "all" &&
      !resource.categories.includes(selectedCategory)
    )
      return false;
    return true;
  });

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "hotline":
        return Phone;
      case "chat":
        return MessageCircle;
      case "text":
        return MessageCircle;
      case "website":
        return Globe;
      case "app":
        return Globe;
      default:
        return Heart;
    }
  };

  const getResourceColor = (isEmergency: boolean) => {
    return isEmergency
      ? "bg-red-50 border-red-200"
      : "bg-blue-50 border-blue-200";
  };

  const handleContact = (resource: CrisisResource) => {
    if (resource.type === "hotline" || resource.type === "text") {
      // In a real app, this would initiate a call or text
      console.log(`Contacting ${resource.title}: ${resource.contact}`);
    } else {
      // Open website or app
      window.open(`https://${resource.contact}`, "_blank");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Crisis Support Resources
        </h1>
        <p className="text-gray-600">
          If you're experiencing a mental health crisis, help is available 24/7.
          You're not alone.
        </p>
      </div>

      {/* Emergency Alert */}
      <Card className="mb-8 bg-red-50 border-red-200">
        <CardContent className="p-6">
          <div className="flex items-start">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-4 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                In Immediate Crisis?
              </h3>
              <p className="text-red-700 mb-4">
                If you're having thoughts of suicide or self-harm, please reach
                out immediately:
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => window.open("tel:988")}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call 988
                </Button>
                <Button
                  onClick={() => window.open("sms:741741&body=HOME")}
                  variant="outline"
                  className="border-red-300 text-red-700 hover:bg-red-50"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Text HOME to 741741
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="emergency-only"
              checked={showEmergencyOnly}
              onChange={(e) => setShowEmergencyOnly(e.target.checked)}
              className="mr-2"
            />
            <label
              htmlFor="emergency-only"
              className="text-sm font-medium text-gray-700"
            >
              Show emergency resources only
            </label>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const IconComponent = getResourceIcon(resource.type);
          return (
            <Card
              key={resource.id}
              className={`hover:shadow-lg transition-shadow ${getResourceColor(
                resource.isEmergency
              )}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div
                      className={`p-2 rounded-lg mr-3 ${
                        resource.isEmergency ? "bg-red-100" : "bg-blue-100"
                      }`}
                    >
                      <IconComponent
                        className={`h-5 w-5 ${
                          resource.isEmergency
                            ? "text-red-600"
                            : "text-blue-600"
                        }`}
                      />
                    </div>
                    <div>
                      <CardTitle className="text-lg">
                        {resource.title}
                      </CardTitle>
                      <p className="text-sm text-gray-600 capitalize">
                        {resource.type}
                      </p>
                    </div>
                  </div>
                  {resource.isEmergency && (
                    <Shield className="h-5 w-5 text-red-600" />
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  {resource.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Contact
                  </h4>
                  <p className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                    {resource.contact}
                  </p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Availability
                  </h4>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{resource.availability}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Languages
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {resource.languages.map((lang, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Categories
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {resource.categories.map((category, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => handleContact(resource)}
                  className="w-full"
                  variant={resource.isEmergency ? "primary" : "outline"}
                >
                  {resource.type === "hotline" || resource.type === "text"
                    ? "Contact Now"
                    : "Visit Resource"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Support Information */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-blue-500" />
            Additional Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Self-Care Tips
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Practice deep breathing exercises</li>
                <li>• Take a walk or get fresh air</li>
                <li>• Listen to calming music</li>
                <li>• Reach out to a trusted friend or family member</li>
                <li>• Use grounding techniques (5-4-3-2-1 method)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Warning Signs
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Thoughts of self-harm or suicide</li>
                <li>• Feeling hopeless or trapped</li>
                <li>• Extreme mood swings</li>
                <li>• Withdrawing from activities and relationships</li>
                <li>• Changes in sleep or appetite</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

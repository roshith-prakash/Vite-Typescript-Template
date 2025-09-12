import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Globe, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function CrisisSupportHelpline() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 p-6 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-4xl mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-3 flex justify-center items-center gap-2">
          <HeartPulse className="h-8 w-8 text-red-600" />
          Crisis Support Helpline
        </h1>
        <p className="text-gray-600 text-lg">
          If you are in emotional distress or need urgent support, please reach
          out immediately. You are not alone.
        </p>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {/* Call Helpline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-lg rounded-2xl border-l-4 border-red-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-600" />
                Call a Helpline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span>National Helpline</span>
                  <Button className="rounded-xl bg-red-600 hover:bg-red-700">
                    1800-123-456
                  </Button>
                </li>
                <li className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span>Suicide Prevention (24/7)</span>
                  <Button className="rounded-xl bg-red-600 hover:bg-red-700">
                    1800-789-101
                  </Button>
                </li>
                <li className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span>Emergency Services</span>
                  <Button className="rounded-xl bg-red-600 hover:bg-red-700">
                    112
                  </Button>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Support */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-lg rounded-2xl border-l-4 border-blue-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                Live Chat Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-3">
                Prefer typing instead of calling? Connect with a trained
                counselor instantly.
              </p>
              <Button className="w-full rounded-xl bg-blue-600 hover:bg-blue-700">
                Start Live Chat
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Online Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="shadow-lg rounded-2xl border-l-4 border-teal-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-teal-600" />
                Online Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="p-3 bg-teal-50 rounded-lg">
                  <a href="#" className="text-teal-700 underline">
                    Mental Health Foundation
                  </a>
                </li>
                <li className="p-3 bg-teal-50 rounded-lg">
                  <a href="#" className="text-teal-700 underline">
                    Coping with Anxiety – Self Help Guide
                  </a>
                </li>
                <li className="p-3 bg-teal-50 rounded-lg">
                  <a href="#" className="text-teal-700 underline">
                    Find a Local Support Group
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Safety Plan */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="shadow-lg rounded-2xl border-l-4 border-purple-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-purple-600" />
                Personal Safety Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-3">
                Write down steps and contacts to reach when you feel unsafe.
              </p>
              <Button className="w-full rounded-xl bg-purple-600 hover:bg-purple-700">
                Create Safety Plan
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

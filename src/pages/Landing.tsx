import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, Variants } from "framer-motion";
import { Heart, Smile, Users } from "lucide-react";

import logo from "@/assets/logo_cropped.png";
import { useDBUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";

// Variants for reusable animations
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.8, ease: "easeOut" },
  }),
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function LandingPage() {
  const { dbUser } = useDBUser();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen  text-gray-700">
      {/* Hero Section */}
      <section className="max-w-7xl text-center lg:text-left mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex-1"
        >
          <h1 className="text-5xl font-bold text-purple-900 mb-6">
            MindBloom 🌸
          </h1>
          <p className="text-lg leading-relaxed mb-8 text-purple-700">
            A gentle space to nurture your mental wellness. Track moods, connect
            with supportive communities, and bloom into your best self.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => {
                if (dbUser) {
                  navigate("/profile");
                } else {
                  navigate("/signup");
                }
              }}
              className="bg-purple-500 hover:bg-purple-600 text-white rounded-2xl px-6 py-3 text-lg shadow-lg"
            >
              Get Started
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex-1"
        >
          <img
            src={logo}
            alt="MindBloom illustration"
            className="w-full max-w-md mx-auto drop-shadow-xl"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100 backdrop-blur-md py-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-semibold text-center text-purple-900 mb-12"
          >
            Why Choose MindBloom?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Smile,
                color: "text-pink-500",
                title: "Mood Tracking",
                desc: "Track your emotions daily and see patterns to better understand yourself.",
                bg: "bg-pink-50",
              },
              {
                icon: Users,
                color: "text-blue-500",
                title: "Community Support",
                desc: "Join supportive groups where you can share experiences and find encouragement.",
                bg: "bg-blue-50",
              },
              {
                icon: Heart,
                color: "text-purple-500",
                title: "Mindful Practices",
                desc: "Access guided meditations, journaling prompts, and wellness exercises.",
                bg: "bg-purple-50",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Card className={`rounded-2xl shadow-md ${feature.bg}`}>
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <feature.icon
                      className={`w-12 h-12 ${feature.color} mb-4`}
                    />
                    <h3 className="text-xl font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p>{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-bold text-purple-900 mb-6"
        >
          Ready to start your journey?
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg text-purple-700 mb-8"
        >
          MindBloom is here to support you every step of the way.
        </motion.p>
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={() => {
              if (dbUser) {
                navigate("/profile");
              } else {
                navigate("/signup");
              }
            }}
            className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl px-6 py-3 text-lg shadow-lg"
          >
            Join MindBloom Now
          </Button>
        </motion.div>
      </section>
    </div>
  );
}

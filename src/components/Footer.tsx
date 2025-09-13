import { Flower2, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-purple-100 border-t border-purple-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-purple-800">
        {/* Logo & About */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <Flower2 className="w-7 h-7 text-purple-600" />
            <span className="font-bold text-xl text-purple-900">MindBloom</span>
          </div>
          <p className="text-sm leading-relaxed">
            MindBloom is your safe space for mindfulness, mood tracking, and
            community wellness. Helping you bloom into your best self.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center">
          <h3 className="font-semibold text-lg text-purple-900 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/dashboard"
                className="hover:text-purple-600 transition"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/journal" className="hover:text-purple-600 transition">
                Journal
              </Link>
            </li>
            <li>
              <Link to="/eq-test" className="hover:text-purple-600 transition">
                EQ Test
              </Link>
            </li>
            <li>
              <Link
                to="/exercises"
                className="hover:text-purple-600 transition"
              >
                Exercises
              </Link>
            </li>
            <li>
              <Link
                to="/challenges"
                className="hover:text-purple-600 transition"
              >
                Wellness Challenges
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:text-purple-600 transition">
                Profile
              </Link>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div className="text-center md:text-right">
          <h3 className="font-semibold text-lg text-purple-900 mb-3">
            Stay Connected
          </h3>
          <div className="flex justify-center md:justify-end gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              className="p-2 rounded-full bg-white shadow hover:bg-purple-50 transition"
            >
              <Facebook className="w-5 h-5 text-purple-600" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="p-2 rounded-full bg-white shadow hover:bg-purple-50 transition"
            >
              <Twitter className="w-5 h-5 text-purple-600" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="p-2 rounded-full bg-white shadow hover:bg-purple-50 transition"
            >
              <Instagram className="w-5 h-5 text-purple-600" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="p-2 rounded-full bg-white shadow hover:bg-purple-50 transition"
            >
              <Linkedin className="w-5 h-5 text-purple-600" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-purple-200 text-center py-4 text-sm text-purple-600">
        © {new Date().getFullYear()} MindBloom. All rights reserved.
      </div>
    </footer>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { Users, BookOpen, Star, UserPlus } from "lucide-react";

const Dashboard = () => {
  const userName = "Admin"; // চাইলে backend থেকে আনবে

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-6 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold">Welcome back, {userName}! 👋</h1>
          <p className="text-sm opacity-90">Here’s what’s happening with your academy today.</p>
        </div>

        {/* Stats Cards (clickable) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link to="/mentors" className="block bg-white rounded-xl p-4 shadow hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <Users className="text-indigo-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Mentors</h2>
                <p className="text-gray-500 text-sm">View all</p>
              </div>
            </div>
          </Link>

          <Link to="/courses" className="block bg-white rounded-xl p-4 shadow hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <BookOpen className="text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Courses</h2>
                <p className="text-gray-500 text-sm">Browse courses</p>
              </div>
            </div>
          </Link>

          {/* তোমার রাউটে 'reviews' নেই, তাই Courses-এই নিয়ে যাচ্ছি */}
          <Link to="/courses" className="block bg-white rounded-xl p-4 shadow hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Star className="text-yellow-500" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Reviews</h2>
                <p className="text-gray-500 text-sm">See course feedback</p>
              </div>
            </div>
          </Link>

          <Link to="/students" className="block bg-white rounded-xl p-4 shadow hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="bg-pink-100 p-3 rounded-lg">
                <UserPlus className="text-pink-500" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Students</h2>
                <p className="text-gray-500 text-sm">Manage students</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Actions (clickable buttons -> routes) */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/mentors/new"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              ➕ Add Mentor
            </Link>
            <Link
              to="/addCourses"
              className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
            >
              📚 Add Course
            </Link>
            <Link
              to="/courses"
              className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition"
            >
              ⭐ View Courses/Reviews
            </Link>
            <Link
              to="/courseCategories"
              className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
            >
              🗂️ Course Categories
            </Link>
            <Link
              to="/students"
              className="px-4 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition"
            >
              👥 Manage Students
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

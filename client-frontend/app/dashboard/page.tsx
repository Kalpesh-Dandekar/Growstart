"use client";

import { HiOutlineUserGroup, HiOutlineBriefcase, HiOutlineChartBar } from "react-icons/hi";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-sky-50 p-8 font-poppins">

      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome Back, Startup 🚀</h1>
        <p className="text-gray-600 text-lg">Here's a quick overview of your ecosystem today.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition">
          <div className="p-4 bg-yellow-100 rounded-full">
            <HiOutlineUserGroup className="text-yellow-500 text-3xl" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Collaborations</h3>
            <p className="text-gray-500">12 Active</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition">
          <div className="p-4 bg-orange-100 rounded-full">
            <HiOutlineBriefcase className="text-orange-500 text-3xl" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Open Jobs</h3>
            <p className="text-gray-500">8 Positions</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition">
          <div className="p-4 bg-sky-100 rounded-full">
            <HiOutlineChartBar className="text-sky-500 text-3xl" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Campaigns</h3>
            <p className="text-gray-500">5 Active</p>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Activities</h2>
        <ul className="space-y-3">
          <li className="p-3 rounded-xl hover:bg-gray-50 transition flex justify-between">
            Collaboration request accepted
            <span className="text-gray-400 text-sm">2h ago</span>
          </li>
          <li className="p-3 rounded-xl hover:bg-gray-50 transition flex justify-between">
            Job posted for UX Designer
            <span className="text-gray-400 text-sm">5h ago</span>
          </li>
          <li className="p-3 rounded-xl hover:bg-gray-50 transition flex justify-between">
            Marketing campaign launched
            <span className="text-gray-400 text-sm">1d ago</span>
          </li>
        </ul>
      </div>

    </main>
  );
}

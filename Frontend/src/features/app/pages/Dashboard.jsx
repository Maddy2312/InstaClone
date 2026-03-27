import React, { useState } from "react";
import Nav from "../components/Nav";
import Activity from "../components/Activity";
import Post from "../components/Post";
import { CiSearch } from "react-icons/ci";
import Primary from "../components/Primary";
import General from "../components/General";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("primary");

  return (
    <div className="w-full h-screen bg-linear-to-br from-gray-900 via-neutral-900 to-black text-white">
      <Nav />

      <div className="h-full w-full flex gap-6 p-4 min-h-0">
        
        {/* Left Panel: Activity */}
        <div className="h-full w-[25%] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-amber-400 scrollbar-track-gray-700">
          <div className="flex flex-col items-end gap-6">
            <Activity />
          </div>
        </div>

        {/* Center Panel: Posts */}
        <div className="h-full w-[50%] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-amber-400 scrollbar-track-gray-700 flex flex-col gap-6">
          <Post />
          <Post />
          <Post />
          <Post />
        </div>

        {/* Right Panel: Messages */}
        <div className="h-full w-[25%] flex flex-col gap-4">
          <div className="w-full h-full bg-neutral-700/40 backdrop-blur-xl rounded-3xl p-4 flex flex-col gap-4 shadow-lg mt-2">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-lg font-bold">Messages</h1>
              <div className="text-2xl cursor-pointer hover:text-amber-400 transition">💬</div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-2 bg-zinc-600/40 rounded-full px-4 py-2 hover:bg-zinc-600/60 transition">
              <CiSearch className="text-xl" />
              <input
                type="text"
                placeholder="Search Messages"
                className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
              />
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mt-2 border-b border-gray-600">
              <button
                onClick={() => setActiveTab("primary")}
                className={`pb-1 font-semibold ${
                  activeTab === "primary"
                    ? "text-amber-400 border-b-2 border-amber-400"
                    : "text-gray-300 hover:text-white transition"
                }`}
              >
                Primary
              </button>
              <button
                onClick={() => setActiveTab("general")}
                className={`pb-1 font-semibold ${
                  activeTab === "general"
                    ? "text-amber-400 border-b-2 border-amber-400"
                    : "text-gray-300 hover:text-white transition"
                }`}
              >
                General
              </button>
            </div>

            {/* Tab Content */}
            <div className="mt-2 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-amber-400 scrollbar-track-gray-700">
              {activeTab === "primary" && <Primary />}
              {activeTab === "general" && <General />}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
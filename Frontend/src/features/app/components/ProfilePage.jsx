import React from "react";
import Nav from "./Nav";
import { FaUserPlus, FaEnvelope } from "react-icons/fa";
import { FaRegHeart, FaRegComment } from "react-icons/fa";
import Post from "./Post";

const ProfilePage = () => {
  const skills = ["React", "Tailwind CSS", "Node.js", "UI/UX", "Web3"];

  return (
    <div className="h-screen w-full bg-linear-to-br from-gray-900 via-neutral-900 to-gray-800 text-white">
      <Nav />

      <div className="h-full w-full flex gap-8 p-8 py-0 min-h-0">

        {/* Left Panel: Profile Card */}
        <div className="h-full w-[30%] flex flex-col items-center">
          <div className="flex flex-col items-center gap-6 bg-neutral-700/40 backdrop-blur-xl p-8 rounded-3xl shadow-xl">

            {/* Profile Image with Glow + Overlay */}
            <div className="relative h-64 w-64 rounded-full overflow-hidden shadow-[0_0_50px_rgba(251,191,36,0.6)]">
              <img
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                src="https://images.unsplash.com/photo-1773645451271-cdc31a13a37c?q=80&w=765&auto=format&fit=crop"
                alt="Profile"
              />
              <div className="absolute inset-0 rounded-full ring-4 ring-amber-400/40 animate-pulse"></div>
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent rounded-full"></div>
            </div>

            {/* User Info Card */}
            <div className="flex flex-col items-center gap-3 bg-zinc-900/80 p-4 rounded-2xl shadow-lg w-full text-center">
              <h1 className="text-xl font-bold text-white">Madhav Sharma</h1>
              <p className="text-gray-400 text-sm px-4">
                Passionate web developer and tech enthusiast. Love creating sleek UI/UX designs and exploring new frameworks.
              </p>
              <p className="text-sm text-gray-300 break-all">Madhav2580sharma@gmail.com</p>

              {/* Skills / Interests */}
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-500 text-white font-bold rounded-full text-xs hover:bg-amber-500/50 transition cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-amber-400 text-black font-semibold rounded-xl hover:bg-linear-to-r hover:from-amber-400 hover:to-yellow-400 transition">
                <FaUserPlus /> Follow
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white font-semibold rounded-xl hover:bg-gray-700 transition">
                <FaEnvelope /> Message
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Content / Stats / Feed */}
        <div className="h-full w-[70%] rounded-3xl p-0 flex flex-col gap-2 shadow-inner">

          <h2 className="text-xl font-bold">Profile Overview</h2>

          {/* Stats Grid */}
          <div className="flex justify-between gap-6">
            {[
              { label: "Posts", value: "124" },
              { label: "Followers", value: "3.2K" },
              { label: "Following", value: "256" },
              { label: "Projects", value: "12" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-neutral-700/60 rounded-xl p-2 flex flex-col h-full w-full items-center justify-center shadow-md hover:scale-105 transition-transform relative overflow-hidden">
                <h3 className="text-lg font-semibold">{stat.label}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>
        <div className="h-full w-full overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-amber-400 scrollbar-track-gray-700 flex flex-col gap-6 mb-24">
            <Post />
            <Post />
            <Post />
            <Post />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
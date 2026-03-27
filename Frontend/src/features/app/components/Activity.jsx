import React from "react";

const Activity = () => {
  return (
    <div className="w-[90%] bg-neutral-700/40 backdrop-blur-xl rounded-3xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-white">Activity</h1>
        <button className="text-amber-400 font-semibold hover:underline transition">
          See all
        </button>
      </div>

      {/* Stories About You */}
      <div className="my-6">
        <h2 className="font-semibold text-gray-200 mb-2">Stories About You</h2>
        <div className="flex items-center gap-4 p-3 bg-neutral-800/50 rounded-xl hover:bg-neutral-800/70 transition cursor-pointer">
          <div className="h-14 w-14 rounded-full overflow-hidden ring-2 ring-amber-400">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1773332585687-85beb4da71ab?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Mention"
            />
          </div>
          <div className="flex flex-col">
            <h3 className="text-white font-semibold">Mentions</h3>
            <p className="text-gray-400 text-sm">2 stories mention you</p>
          </div>
        </div>
      </div>

      {/* New Section */}
      <div className="mt-6">
        <h2 className="font-semibold text-gray-200 mb-2">New</h2>
        <div className="flex flex-col gap-3">
          <div className="p-3 bg-neutral-800/50 rounded-xl hover:bg-neutral-800/70 transition cursor-pointer">
            <p className="text-gray-200 text-sm">John liked your post</p>
            <span className="text-gray-400 text-xs">5 minutes ago</span>
          </div>
          <div className="p-3 bg-neutral-800/50 rounded-xl hover:bg-neutral-800/70 transition cursor-pointer">
            <p className="text-gray-200 text-sm">Anna commented: "Great work!"</p>
            <span className="text-gray-400 text-xs">12 minutes ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activity;
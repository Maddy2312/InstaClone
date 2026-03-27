import React from "react";
import { CiMenuBurger, CiShare2 } from "react-icons/ci";
import { FaHeart, FaComment } from "react-icons/fa";

const Post = () => {
  return (
    <div className="bg-neutral-700/30 backdrop-blur-lg rounded-3xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center px-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full overflow-hidden ring-2 ring-amber-400">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1774112168823-63b5842067a1?q=80&w=1631&auto=format&fit=crop"
              alt="User"
            />
          </div>
          <div>
            <h1 className="font-semibold text-white">Briansky</h1>
            <p className="text-sm text-gray-400">12 minutes ago</p>
          </div>
        </div>
        <CiMenuBurger className="text-gray-300 hover:text-white cursor-pointer transition" />
      </div>

      {/* Content */}
      <div className="px-4 mt-4 flex flex-col gap-4">
        <p className="text-gray-200 text-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Provident harum exercitationem cum? Dolore velit nulla facilis voluptatibus magni omnis officia esse adipisci aliquid ex? Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate velit ipsum rem hic, dolores iste distinctio temporibus incidunt eum voluptas eveniet nulla facilis sit exercitationem vel quis, earum voluptatum reiciendis quia inventore ratione! Quibusdam id quod fugiat consequuntur vitae molestias eveniet perferendis voluptatibus illum cupiditate incidunt, aperiam tempore ex officia in temporibus doloremque dolore quasi cumque nesciunt iure? Facere veritatis odio modi delectus aut iure esse debitis vitae ratione ipsa harum magnam, reprehenderit corporis, enim repellat consequuntur excepturi? Explicabo alias, nesciunt veniam quibusdam incidunt quae facilis in quaerat voluptates delectus quam labore blanditiis eos porro earum architecto quod, ea adipisci commodi repellat id est ab provident laborum! Maxime ex est enim debitis necessitatibus obcaecati officiis veniam error numquam quisquam vel sed repellendus fuga nemo molestias sint voluptatibus culpa, facilis rerum minus nam! Nulla obcaecati nihil expedita incidunt pariatur autem magnam vero totam. Vitae ut quae totam repudiandae officia, officiis, magnam ex tenetur, eligendi esse odit veniam placeat. Provident voluptatibus placeat reiciendis, natus modi numquam earum quam ratione distinctio voluptatum culpa aliquid? Unde reprehenderit explicabo eligendi libero natus ipsa omnis eos quibusdam, mollitia beatae nobis recusandae! Animi adipisci debitis soluta harum, atque officia numquam ducimus asperiores nisi odio id quaerat error quos fuga dolores dolor. Molestias quaerat mollitia possimus ducimus odit hic voluptates nostrum quae laborum officiis pariatur, dolorum impedit facilis ipsum consequuntur officia! Quae maxime, eaque minima voluptatum repellendus fuga praesentium, assumenda, distinctio soluta enim ad modi debitis? Natus, laudantium?
        </p>
        <div className="h-64 w-full overflow-hidden rounded-2xl">
          <img
            className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
            src="https://images.unsplash.com/photo-1774112168626-266b10cbb44e?q=80&w=1631&auto=format&fit=crop"
            alt="Post"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-8 px-6 py-4 text-xl text-gray-300 mt-2">
        <FaHeart className="hover:text-amber-400 cursor-pointer transition" />
        <FaComment className="hover:text-blue-400 cursor-pointer transition" />
        <CiShare2 className="hover:text-green-400 cursor-pointer transition" />
      </div>

      {/* Comment Box */}
      <div className="flex items-center gap-4 px-4 py-2 mt-2">
        <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-gray-500">
          <img
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1774112168823-63b5842067a1?q=80&w=1631&auto=format&fit=crop"
            alt="User"
          />
        </div>
        <input
          type="text"
          placeholder="Write your comment..."
          className="bg-zinc-800/60 placeholder-gray-400 rounded-full px-4 py-2 w-full text-sm text-white outline-none focus:ring-2 focus:ring-amber-400 transition"
        />
      </div>
    </div>
  );
};

export default Post;
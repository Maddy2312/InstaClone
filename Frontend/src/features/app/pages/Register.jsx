import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="w-screen h-screen bg-black flex">
      <div className="w-full h-full px-18 py-8">
        <div className="w-full h-full bg-green-200 rounded-3xl">
          <img
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/file-1770011325124-6406cef137e1image?w=416&dpr=2&auto=format&fit=crop&q=60"
            alt=""
          />
        </div>
      </div>

      <div className="w-full h-full text-white flex items-center justify-center">
        <form className="p-6 bg-black shadow-md rounded-xl">
          <div className="text-center my-4 mb-16">
            <h2 className="text-6xl font-normal my-4">Sign Up Account</h2>
            <p className="text-zinc-400">
              Enter your personal data to create your account.
            </p>

            <div className="flex items-center justify-center gap-16 my-4">
              <div className="flex items-center gap-2">
                <FcGoogle />
                <h3>Google</h3>
              </div>
              <div className="flex items-center gap-2">
                <FaGithub />
                <h3>Github</h3>
              </div>
            </div>
          </div>

          <div className="m-1 flex flex-col gap-2">
            <h1>Username</h1>
            <input
              type="username"
              name="username"
              placeholder="Username"
              className="w-full mb-3 p-2 rounded bg-zinc-800"
              required
            />
          </div>

          <div className="m-1 flex flex-col gap-2">
            <h1>Email</h1>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full mb-3 p-2 rounded bg-zinc-800"
              required
            />
          </div>

          <div className="m-1 flex flex-col gap-2">
            <h1>Password</h1>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full mb-2 p-2 rounded bg-zinc-800"
              required
            />
          </div>

          <p>Must be at least 8 characters</p>

          <button
            type="submit"
            className="w-full bg-white text-black font-medium p-2 rounded my-8 hover:bg-gray-200"
          >
            Sign Up
          </button>

          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-zinc-400 underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
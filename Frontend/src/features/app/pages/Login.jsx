import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import AuthImg from "../components/AuthImg";

const Login = () => {
  return (
    <div className="w-full h-full flex">
        <AuthImg />
      <div className="w-full h-full text-white flex items-center justify-center">
        <form className="p-6 bg-black shadow-md rounded-xl">
          <div className="text-center my-4 mb-16">
            <h2 className="text-6xl font-normal my-4">Log in Account</h2>
            <p className="text-zinc-400">
              Enter your personal data to log in your account.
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
            className="w-full bg-white text-black font-medium p-2 rounded my-8"
          >
            Log in
          </button>

          <p>
            Create a new account{" "}
            <Link to="/register" className="text-zinc-400 underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
      </div>
  );
};

export default Login;
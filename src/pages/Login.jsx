import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

const Login = () => {
  const [state, setState] = useState("Sign up");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();
  };
  return (
    <div>
      <form className="min-h-[80vh] flex items-center">
        <div className="flex flex-col gap-3 m-auto p-8 min-w-[340px] sm:min-w-96  rounded-xl text-zinc-500 text-sm shadow-lg">
          <p className="text-2xl font-semibold">
            {state === "Sign up" ? state : "Login"}
          </p>
          <p>
            Please {state === "Sign up" ? state : "Login"} to book appointment
          </p>
          {state === 'Sign up' ?
          <div className="w-full">
            <p>Full Name</p>
            <input
              className=" border border-zinc-300 rounded w-full p-2 mt-1"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>:"" }
          <div className="w-full">
            <p>Email</p>
            <input
              className=" border border-zinc-300 rounded w-full p-2 mt-1"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div className="w-full">
            <p>Password</p>
            <input
              className=" border border-zinc-300 rounded w-full p-2 mt-1"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <button className="p-3 bg-primary text-white rounded-2xl mt-5">
            {state === "Sign up" ? state : "Login"}
          </button>
          {state === "Sign up" ? (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => setState("Login")}
                className="bg-text-2 underline cursor-pointer"
              >
                Login here
              </span>{" "}
            </p>
          ) : (
            <p>
              {" "}
              Create a new account?{" "}
              <span onClick={() => setState("Sign up")}>Click here</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;

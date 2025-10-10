"use client";
import { User, Mail, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
export default function SignUpForm({ SucessfullySignedUp }) {
  const [signUpData, setSignUpData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const HandelSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (signUpData.username && signUpData.email && signUpData.password) {
      try {
        console.log(signUpData);
        const sighupreponse = await axios.post(
          `/api/auth/signup`,
          {
            name: signUpData.username,
            email: signUpData.email,
            password: signUpData.password,
          },
          {
            withCredentials: true,
          }
        );
        if (sighupreponse.data) {
          toast.success("Account created successfully..");
          SucessfullySignedUp();
        }
      } catch (error) {
        console.error(error);
        setLoading(false);

        toast.error("Failed to create an account. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      alert("Please fill all the fields");
    }
  };
  return (
    <div className="w-full max-w-md space-y-8 p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Create an Account
        </h2>
        <p className="mt-2 text-slate-400">Get started with Chatrr today!</p>
      </div>

      <form className="space-y-6" onSubmit={HandelSignUp}>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <User className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            id="username"
            name="username"
            type="text"
            required
            onChange={(e) =>
              setSignUpData({ ...signUpData, username: e.target.value })
            }
            className="block w-full rounded-md border-0 bg-slate-800 py-3 pl-10 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-500 sm:text-sm"
            placeholder="Username"
          />
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            onChange={(e) =>
              setSignUpData({ ...signUpData, email: e.target.value })
            }
            className="block w-full rounded-md border-0 bg-slate-800 py-3 pl-10 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-500 sm:text-sm"
            placeholder="Email address"
          />
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Lock className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            onChange={(e) =>
              setSignUpData({ ...signUpData, password: e.target.value })
            }
            className="block w-full rounded-md border-0 bg-slate-800 py-3 pl-10 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-500 sm:text-sm"
            placeholder="Password"
          />
        </div>

        <div>
          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-orange-500 px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-colors"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </div>
      </form>
    </div>
  );
}

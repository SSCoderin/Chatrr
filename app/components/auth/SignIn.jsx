"use client";
import { Mail, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
export default function SignInForm({ successfullySignedIn }) {
  const [signInData, setSignInData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (signInData.email && signInData.password) {
      try {
        console.log(signInData);
        const signInResponse = await axios.post(
          `/api/auth/signin`,
          {
            email: signInData.email,
            password: signInData.password,
          },
          {
            withCredentials: true,
          }
        );
        if (signInResponse.data && successfullySignedIn) {
          successfullySignedIn();
        }
      } catch (error) {
        setLoading(false);

        console.log(error);
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    } else {
      toast("Please fill all the fields");
    }
  };

  return (
    <div className="w-full max-w-md space-y-8 p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Welcome Back!
        </h2>
        <p className="mt-2 text-slate-400">Sign in to continue to Chatrr</p>
      </div>

      <form className="space-y-6" onSubmit={handleSignIn}>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            onChange={(e) =>
              setSignInData({ ...signInData, email: e.target.value })
            }
            required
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
            onChange={(e) =>
              setSignInData({ ...signInData, password: e.target.value })
            }
            required
            className="block w-full rounded-md border-0 bg-slate-800 py-3 pl-10 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-orange-500 sm:text-sm"
            placeholder="Password"
          />
        </div>

        <div>
          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-orange-500 px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-colors"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}

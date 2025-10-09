"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, UserCircle } from "lucide-react";
import SignIn from "./auth/SignIn";
import SignUp from "./auth/SignUp";
import { useAuthstore } from "../../lib/store/useAuth";
import { useRouter } from "next/navigation";
const SignIn_constructor = ({ onClose, onSwitchToSignUp, handelsignedin }) => (
  <div className="p-8 text-white">
    <SignIn successfullySignedIn={handelsignedin} />
    <div className="mt-6">
      <p className="text-sm text-slate-400">
        Don&apos;t have an account?{" "}
        <button
          onClick={onSwitchToSignUp}
          className="text-orange-500 hover:underline font-bold"
        >
          Sign Up
        </button>
      </p>
    </div>
  </div>
);

const SignUp_constructor = ({ onClose, onSwitchToSignIn, handelsignedup }) => (
  <div className="p-8 text-white">
    <SignUp SucessfullySignedUp={handelsignedup} />
    <div className="mt-6">
      <p className="text-sm text-slate-400">
        Already have an account?{" "}
        <button
          onClick={onSwitchToSignIn}
          className="text-orange-500 hover:underline font-bold"
        >
          Sign In
        </button>
      </p>
    </div>
  </div>
);

export default function Header() {
  const router = useRouter();
  const { authUser, isCheckingAuth, checkAuth, logout, connectSocket } =
    useAuthstore();
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [islogedin, setIslogedin] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authUser) {
      setIslogedin(true);
      connectSocket();
    } else {
      setIslogedin(false);
    }
  }, [authUser]);

  const handelsignedup = async () => {
    await checkAuth();
    setIslogedin(true);
    closeModal();
  };

  const closeModal = () => {
    setShowSignIn(false);
    setShowSignUp(false);
  };

  const openSignIn = () => {
    setShowSignUp(false);
    setShowSignIn(true);
  };

  const openSignUp = () => {
    setShowSignIn(false);
    setShowSignUp(true);
  };

  return (
    <>
      <header className="relative z-10 flex flex-row items-center justify-between gap-4 p-2 px-2 sm:px-4 bg-slate-900 border-b border-slate-800">
        <div
          onClick={() => router.replace("/")}
          className="flex flex-row items-center gap-2 cursor-pointer"
        >
          <img src="/chatrr_logo.png" alt="Chatrr Logo" className="w-8 h-8" />
          <h1 className="text-2xl text-white font-bold hidden sm:block">
            Chatrr<span className="text-orange-500">.</span>
          </h1>
        </div>

        <div>
          {islogedin ? (
            <div className="flex flex-row gap-4">
              <button className="flex items-center gap-2 text-slate-300 hover:text-white">
                <UserCircle size={28} />
                <span className="hidden sm:inline">{authUser?.name}</span>
              </button>
              <button
                onClick={logout}
                className="bg-slate-800 text-white font-medium py-2 px-3 sm:px-5 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
              >
                logout
              </button>
            </div>
          ) : (
            <div className="flex flex-row items-center gap-2 sm:gap-4">
              <button
                onClick={openSignIn}
                className="font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={openSignUp}
                className="bg-slate-800 text-white font-medium py-2 px-3 sm:px-5 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </header>

      <AnimatePresence>
        {(showSignIn || showSignUp) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-slate-900 w-full max-w-md rounded-xl shadow-2xl border border-slate-800"
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-slate-500 hover:text-white"
              >
                <X size={24} />
              </button>

              {showSignIn && (
                <SignIn_constructor
                  onClose={closeModal}
                  onSwitchToSignUp={openSignUp}
                  handelsignedin={handelsignedup}
                />
              )}
              {showSignUp && (
                <SignUp_constructor
                  onClose={closeModal}
                  onSwitchToSignIn={openSignIn}
                  handelsignedup={handelsignedup}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

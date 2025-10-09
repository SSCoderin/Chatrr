"use client";
import { ChevronDown } from "lucide-react";
import { useAuthstore } from "../lib/store/useAuth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
export default function Home() {
  const { authUser } = useAuthstore();
  const router = useRouter();

  const handleChatClick = () => {
    if (authUser) {
      router.push("/chat");
    } else {
      toast.error("Login first");
    }
  };
  return (
    <div className="bg-slate-900 min-h-screen text-white font-sans">
      <main>
        <section className="relative flex flex-col items-center justify-center min-h-screen text-center p-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 text-white ">
              Chatrr<span className="text-orange-500">.</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-300 mb-8">
              Chat made simple, fast, and reliable.
            </h2>
            <button
              onClick={handleChatClick}
              className="bg-orange-500 cursor-pointer text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-600 transition-colors duration-300"
            >
              Chat with Chatrr
            </button>
          </div>

          <div className="absolute bottom-20 ">
            <ChevronDown
              className="w-8 h-8 text-slate-500 animate-bounce"
              strokeWidth={1.5}
            />
          </div>
        </section>

        <section className="py-20 px-8 bg-gradient-to-b from-slate-900 to-slate-950">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-white">
                See Chatrr in Action
              </h3>
              <p className="text-slate-400 mt-2">
                A glimpse into our clean and intuitive interface.
              </p>
            </div>

            <div className="flex justify-center items-center">
              <div className="relative group w-full md:w-3/4 lg:w-2/3 h-[30rem] flex items-center justify-center rounded-2xl bg-slate-900/60 border border-slate-800 shadow-2xl backdrop-blur-md overflow-hidden">
                <img
                  src="/s1.png"
                  alt="Chatrr Interface"
                  className="max-w-full max-h-full object-contain rounded-xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20 px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold">
                Everything You Need to Connect
              </h3>
              <p className="text-slate-400 mt-2">
                Key features designed for a seamless conversation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-slate-900 p-8 rounded-lg border border-slate-800">
                <h4 className="text-xl font-semibold text-orange-500 mb-2">
                  Real-Time Delivery
                </h4>
                <p className="text-slate-300">
                  Experience instant message delivery for conversations that
                  flow naturally, without delay.
                </p>
              </div>

              <div className="bg-slate-900 p-8 rounded-lg border border-slate-800">
                <h4 className="text-xl font-semibold text-orange-500 mb-2">
                  Live Status Indicators
                </h4>
                <p className="text-slate-300">
                  See when others are typing or online, and know the status of
                  your messages (sent, delivered, read).
                </p>
              </div>

              <div className="bg-slate-900 p-8 rounded-lg border border-slate-800">
                <h4 className="text-xl font-semibold text-orange-500 mb-2">
                  Complete Chat History
                </h4>
                <p className="text-slate-300">
                  Never lose a memory. Your conversations, with timestamps and
                  unread counts, are always saved.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

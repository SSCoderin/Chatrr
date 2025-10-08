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

        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold">See Chatrr in Action</h3>
              <p className="text-slate-400 mt-2">
                A glimpse into our clean and intuitive interface.
              </p>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <div className="w-full md:w-2/3 lg:w-1/2 h-96 bg-slate-800 rounded-lg border-2 border-slate-700 flex items-center justify-center">
                <span className="text-slate-500">Main App Screenshot</span>
              </div>

              <div className="hidden md:flex w-full md:w-1/3 lg:w-1/4 h-96 bg-slate-800 rounded-lg border-2 border-slate-700 items-center justify-center">
                <span className="text-slate-500">Feature Screenshot</span>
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

// "use client";
// import { useState, useEffect, useRef } from "react";
// import { useChatStore } from "../../../../lib/store/useChat";
// import { useAuthstore } from "@/lib/store/useAuth";
// import NoConversionPage from "../_components/NoConversionPage";
// import axios from "axios";
// import { XCircle } from "lucide-react";
// import { toast } from "react-hot-toast";
// import ChatHeader from "../_components/ChatHeader";

// export default function ChatSection() {
//   const { selectedUserId, selectedUsername, setSelectedUserId } =
//     useChatStore();
//   const { socket, onlineUsers, authUser } = useAuthstore();
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [image, setImage] = useState(null);

//   const messagesEndRef = useRef(null);
//   useEffect(() => {
//     if (!socket) return;

//     const handleNewMessage = (msg) => {
//       if (msg.sender_id !== selectedUserId) return;
//       setMessages((prev) => [...prev, msg]);
//     };

//     socket.on("newMessage", handleNewMessage);

//     return () => {
//       socket.off("newMessage", handleNewMessage);
//     };
//   }, [socket, selectedUserId]);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   useEffect(() => {
//     if (!selectedUserId) return;
//     GetChatHistory();
//   }, [selectedUserId]);

//   const GetChatHistory = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `/api/message/chathistory?id=${selectedUserId}`
//       );
//       setMessages(res.data || []);
//     } catch (error) {
//       toast.error("Failed to get chat history");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => setImage(reader.result);
//     reader.readAsDataURL(file);
//   };

//   const sendMessage = async () => {
//     if (input.trim() === "" && !image) return;
//     const tempId = Date.now();
//     const newMsg = {
//       id: tempId,
//       message: input,
//       image: image || null,
//       receiver_id: selectedUserId,
//       sender_id: authUser?.id,
//       created_at: new Date().toISOString(),
//       isTemporary: true,
//     };

//     setMessages((prev) => [...prev, newMsg]);
//     setInput("");
//     setImage(null);

//     try {
//       const res = await axios.post(`/api/message/send?id=${selectedUserId}`, {
//         message: input,
//         image: image,
//       });

//       if (res.data?.message) {
//         await GetChatHistory();
//       }
//     } catch (error) {
//       setMessages((prev) => prev.filter((msg) => msg.id !== tempId));
//       toast.error("Failed to send message");
//     }
//   };

//   return (
//     <div className="h-full flex flex-col">
//       {!selectedUserId ? (
//         <div className="flex items-center justify-center h-full">
//           <NoConversionPage />
//         </div>
//       ) : (
//         <>
//           <div className="flex-1 overflow-y-auto  flex flex-col space-y-4">
//             <ChatHeader />

//             {loading ? (
//               <div className="text-center text-slate-500">Loading chat...</div>
//             ) : messages.length === 0 ? (
//               <div className="text-center text-slate-400">No messages yet</div>
//             ) : (
//               messages.map((msg) => (
//                 <div
//                   key={msg.id}
//                   className={`flex items-end gap-2 max-w-xs px-4 py-2 rounded-lg break-words ${
//                     msg.receiver_id === selectedUserId
//                       ? "self-end flex-row-reverse"
//                       : "self-start"
//                   }`}
//                 >
//                   <img
//                     src="./avatar.jpg"
//                     alt="avatar"
//                     className="w-8 h-8 rounded-full"
//                   />
//                   <div>
//                     {msg.image && (
//                       <img
//                         src={msg.image}
//                         alt="uploaded"
//                         className="w-40 h-auto rounded-lg mb-2"
//                       />
//                     )}
//                     <div
//                       className={`${
//                         msg.receiver_id === selectedUserId
//                           ? "bg-orange-500 text-white"
//                           : "bg-slate-200 text-slate-900"
//                       } px-4 py-2 rounded-lg`}
//                     >
//                       {msg.message}
//                     </div>
//                     <div className="text-[11px] text-slate-500 mt-1 text-right">
//                       {new Date(msg.created_at).toLocaleTimeString([], {
//                         hour: "2-digit",
//                         minute: "2-digit",
//                         hour12: true,
//                       })}
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//             <div ref={messagesEndRef} />
//           </div>

//           <div className="p-4 border-t border-slate-300 flex gap-2">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type a message..."
//               className="flex-1 border border-slate-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 text-slate-900 focus:ring-orange-500"
//             />

//             <label className="cursor-pointer flex items-center justify-center bg-slate-200 text-slate-700 px-3 rounded hover:bg-slate-300 transition">
//               <input
//                 type="file"
//                 accept="image/*"
//                 className="hidden"
//                 onChange={handleImageChange}
//               />
//               📷
//             </label>

//             <button
//               onClick={sendMessage}
//               className="bg-orange-500 text-white px-8 py-2 rounded hover:bg-orange-600"
//             >
//               {loading ? "..." : "Send"}
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

"use client";
import { useState, useEffect, useRef } from "react";
import { useChatStore } from "../../../../lib/store/useChat";
import { useAuthstore } from "@/lib/store/useAuth";
import NoConversionPage from "../_components/NoConversionPage";
import axios from "axios";
import { toast } from "react-hot-toast";
import ChatHeader from "../_components/ChatHeader";

export default function ChatSection() {
  const { selectedUserId, selecteduserprofilepic } = useChatStore();
  const { socket, authUser } = useAuthstore();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [image, setImage] = useState(null);
  const [uploadingImageId, setUploadingImageId] = useState(null);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!socket) return;
    const handleNewMessage = (msg) => {
      if (msg.sender_id !== selectedUserId) return;
      setMessages((prev) => [...prev, msg]);
    };
    socket.on("newMessage", handleNewMessage);
    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, selectedUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!selectedUserId) return;
    GetChatHistory();
  }, [selectedUserId]);

  const GetChatHistory = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `/api/message/chathistory?id=${selectedUserId}`
      );
      setMessages(res.data || []);
    } catch (error) {
      toast.error("Failed to get chat history");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const sendMessage = async () => {
    if (input.trim() === "" && !image) return;
    const tempId = Date.now();
    const newMsg = {
      id: tempId,
      message: input,
      image: image || null,
      receiver_id: selectedUserId,
      sender_id: authUser?.id,
      created_at: new Date().toISOString(),
      isTemporary: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    if (image) setUploadingImageId(tempId); // 👈 mark temp message with uploading image
    setInput("");
    setImage(null);

    try {
      const res = await axios.post(`/api/message/send?id=${selectedUserId}`, {
        message: input,
        image: image,
      });

      if (res.data?.message) {
        // Replace temporary message with actual message from DB
        await GetChatHistory();
      }
    } catch (error) {
      setMessages((prev) => prev.filter((msg) => msg.id !== tempId));
      toast.error("Failed to send message");
    } finally {
      setUploadingImageId(null);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {!selectedUserId ? (
        <div className="flex items-center justify-center h-full">
          <NoConversionPage />
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto flex flex-col space-y-4">
            <ChatHeader />
            {loading ? (
              <div className="text-center text-slate-500">Loading chat...</div>
            ) : messages.length === 0 ? (
              <div className="text-center text-slate-400">No messages yet</div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 max-w-xs px-4 py-2 rounded-lg break-words ${
                    msg.sender_id === authUser?.id
                      ? "self-end flex-row-reverse"
                      : "self-start"
                  }`}
                >
                  <img
                    src={
                      msg.sender_id === authUser?.id
                        ? authUser?.profilepic
                        : selecteduserprofilepic == null
                        ? "./avatar.jpg"
                        : selecteduserprofilepic
                    }
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="relative">
                    {msg.image && (
                      <div className="relative">
                        <img
                          src={msg.image}
                          alt="uploaded"
                          className={`w-40 h-auto rounded-lg mb-2 ${
                            uploadingImageId === msg.id
                              ? "opacity-50 blur-[1px]"
                              : ""
                          }`}
                        />
                        {uploadingImageId === msg.id && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-sm rounded-lg">
                            Uploading...
                          </div>
                        )}
                      </div>
                    )}
                    {msg.message && (
                      <div
                        className={`${
                          msg.sender_id === authUser?.id
                            ? "bg-orange-500 text-white"
                            : "bg-slate-200 text-slate-900"
                        } px-4 py-2 rounded-lg`}
                      >
                        {msg.message}
                      </div>
                    )}
                    <div className="text-[11px] text-slate-500 mt-1 text-right">
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-300 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border border-slate-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 text-slate-900 focus:ring-orange-500"
            />
            <label className="cursor-pointer flex items-center justify-center bg-slate-200 text-slate-700 px-3 rounded hover:bg-slate-300 transition">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              📷
            </label>
            <button
              onClick={sendMessage}
              className="bg-orange-500 text-white px-8 py-2 rounded hover:bg-orange-600"
            >
              {loading ? "..." : "Send"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

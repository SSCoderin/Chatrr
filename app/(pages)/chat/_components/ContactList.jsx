"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useChatStore } from "../../../../lib/store/useChat";
import { useAuthstore } from "@/lib/store/useAuth";
export default function ContactList() {
  const [allContacts, setAllContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedUserId, setSelectedUsername, setSelecteduserProfilepic } =
    useChatStore();
  const { onlineUsers } = useAuthstore();

  useEffect(() => {
    Getallcontact();
  }, []);

  const Getallcontact = async () => {
    try {
      setLoading(true);
      const contactresponse = await axios.get(`/api/message/contacts`);

      if (Array.isArray(contactresponse.data)) {
        setAllContacts(contactresponse.data);
      } else if (contactresponse.data?.contacts) {
        setAllContacts(contactresponse.data.contacts);
      } else {
        setAllContacts([]);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch contacts");
      setAllContacts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="p-4 text-slate-400">Loading contacts...</p>;
  }

  if (!Array.isArray(allContacts) || allContacts.length === 0) {
    return <p className="p-4 text-slate-400">No contacts found.</p>;
  }

  return (
    <ul>
      {allContacts.map((contact) => (
        <li
          key={contact.id}
          onClick={() => {
            setSelectedUserId(contact.id),
              setSelectedUsername(contact.name),
              setSelecteduserProfilepic(contact.profilepic);
          }}
          className="flex items-center gap-3 py-2 border-b border-slate-700 cursor-pointer hover:bg-slate-800"
        >
          <img
            src={
              contact.profilepic != null ? contact.profilepic : "./avatar.jpg"
            }
            alt={contact.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex flex-col">
            <div className="font-semibold">{contact.name}</div>
            <p
              className={`text-xs ${
                onlineUsers.includes(contact.id.toString())
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {onlineUsers.includes(contact.id.toString())
                ? "online"
                : "offline"}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

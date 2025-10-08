"use client";
import axios from "axios";
import { useState, useEffect } from "react";
export default function ContactList() {
  const [allContacts, setAllContacts] = useState([]);
  useEffect(() => {
    Getallcontact();
  }, []);
  const Getallcontact = async () => {
    try {
      const contactreponse = await axios.get("/api/message/contacts");
      console.log(contactreponse.data);
      setAllContacts(contactreponse.data);
    } catch (error) {}
  };
  return (
    <ul>
      {allContacts.map((contact) => (
        <li
          key={contact.id}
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
            <div className="text-sm text-green-400">online</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

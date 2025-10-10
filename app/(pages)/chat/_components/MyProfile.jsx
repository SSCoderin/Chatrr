"use client";

import { useRef, useState } from "react";
import { Pencil, Loader2 } from "lucide-react";
import { useAuthstore } from "../../../../lib/store/useAuth";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function MyProfile() {
  const fileInputRef = useRef(null);
  const { authUser, onlineUsers, checkAuth } = useAuthstore();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result;

          const response = await axios.post("/api/auth/updateprofile", {
            profilepic: base64,
          });

          if (response.data) {
            console.log("exact reponse", response.data);
            await checkAuth();
            toast.success("Profile picture updated successfully");
          }
        } catch (error) {
          console.error("Error uploading profile picture:", error);
          toast.error("Failed to update profile picture");
        } finally {
          setIsUploading(false);
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error reading file:", error);
      toast.error("Failed to process image");
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700 relative">
      <div className="relative">
        <img
          src={authUser?.profilepic ? authUser.profilepic : "/avatar.jpg"}
          alt="My avatar"
          className={`w-12 h-12 rounded-full object-cover border ${
            isUploading ? "opacity-50" : ""
          }`}
        />

        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full">
            <Loader2 className="w-5 h-5 text-white animate-spin" />
          </div>
        )}

        <button
          onClick={triggerFileInput}
          disabled={isUploading}
          className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md cursor-pointer"
          title="Change profile picture"
        >
          <Pencil
            className={`w-4 h-4 ${
              isUploading ? "text-gray-400" : "text-gray-600"
            }`}
          />
        </button>

        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div>
        <h1 className="font-semibold text-white">{authUser.name}</h1>
        <p
          className={`text-xs ${
            authUser && onlineUsers.includes(authUser.id.toString())
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {authUser && onlineUsers.includes(authUser.id.toString())
            ? "Online"
            : "Offline"}
        </p>
      </div>
    </div>
  );
}

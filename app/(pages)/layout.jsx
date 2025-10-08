"use client";
import { useEffect } from "react";
import { useAuthstore } from "../../lib/store/useAuth";
export default function Layout({ children }) {
  const { authUser } = useAuthstore();

  useEffect(() => {
    if (!authUser) {
      window.location.href = "/";
    }
  }, [authUser]);
  return (
    <div>
      this is header must call before acess to all apges
      <div>{children}</div>
    </div>
  );
}

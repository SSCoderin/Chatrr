"use client";
import { useEffect } from "react";
import { useAuthstore } from "../../lib/store/useAuth";
export default function Layout({ children }) {
  const { authUser, isCheckingAuth } = useAuthstore();

  useEffect(() => {
    if (!authUser) {
      window.location.href = "/";
    }
  }, [authUser]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/socket`);
  }, []);

  if (isCheckingAuth) {
    return <div> Loading...</div>;
  }
  return (
    <div>
      <div>{children}</div>
    </div>
  );
}

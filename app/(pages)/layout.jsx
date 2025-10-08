import { div } from "framer-motion/client";

// pages/layout.jsx
export default function Layout({ children }) {
  return (
    <div>
      this is header must call before acess to all apges
      <div>{children}</div>
    </div>
  );
}

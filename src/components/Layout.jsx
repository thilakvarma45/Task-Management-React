import { motion } from "framer-motion";

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        {children}
      </div>
    </div>
  );
};

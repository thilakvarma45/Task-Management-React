import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const Card = ({ className, children, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-2xl border border-gray-200 bg-white shadow-lg p-6",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

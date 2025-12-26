import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const Input = ({ className, ...props }) => {
  return (
    <motion.div 
      initial={false}
      animate={{ scale: 1 }}
      whileFocus={{ scale: 1.01 }}
      className="relative w-full"
    >
      <input
        className={cn(
          "flex h-14 w-full rounded-2xl border-2 border-gray-200 bg-gray-50/50 px-5 py-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:shadow-md disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
          className
        )}
        {...props}
      />
    </motion.div>
  );
};

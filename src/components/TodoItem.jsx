import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Checkbox } from "./ui/Checkbox";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";
import { useTodo } from "../context/TodoContext";

export const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useTodo();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ scale: 1.01 }}
      className={cn(
        "group flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors mb-3 shadow-sm",
        todo.completed && "opacity-60"
      )}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => toggleTodo(todo.id)}
      />
      
      <span
        className={cn(
          "flex-1 text-sm font-medium transition-all duration-300",
          todo.completed ? "text-muted-foreground line-through decoration-primary/50 decoration-2" : "text-foreground"
        )}
      >
        {todo.text}
      </span>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-400"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </motion.div>
  );
};

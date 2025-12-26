import { AnimatePresence, motion } from "framer-motion";
import { useTodo } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";

export const TodoList = () => {
  const { filteredTodos } = useTodo();

  if (filteredTodos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl">✨</span>
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">No tasks found</h3>
        <p className="text-muted-foreground text-sm">Add a new task to get started!</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-1">
      <AnimatePresence mode="popLayout">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </div>
  );
};

import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { getTasks, createTask, updateTask, deleteTask } from "../lib/api";

const TodoContext = createContext();

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodo must be used within TodoProvider");
  return context;
};

export const TodoProvider = ({ children }) => {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (user) {
      setLoading(true);
      getTasks(user.id)
        .then(({ tasks }) => setTodos(tasks))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setTodos([]);
      setLoading(false);
    }
  }, [user]);

  const addTodo = async (text) => {
    const { task } = await createTask(user.id, text);
    setTodos([task, ...todos]);
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    const { task } = await updateTask(user.id, id, { completed: !todo.completed });
    setTodos(todos.map((t) => (t.id === id ? task : t)));
  };

  const deleteTodo = async (id) => {
    await deleteTask(user.id, id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <TodoContext.Provider
      value={{
        filteredTodos,
        addTodo,
        toggleTodo,
        deleteTodo,
        filter,
        setFilter,
        stats,
        loading,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

import { useState } from "react";
import { Plus } from "lucide-react";
import { useTodo } from "../context/TodoContext";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

export const AddTodo = () => {
  const [text, setText] = useState("");
  const { addTodo } = useTodo();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim()) {
      try {
        await addTodo(text.trim());
        setText("");
      } catch (error) {
        console.error("Failed to add task:", error);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1"
      />
      <Button 
        type="submit" 
        size="icon" 
        disabled={!text.trim()}
        className="shrink-0 aspect-square"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </form>
  );
};

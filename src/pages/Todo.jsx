import { TodoProvider } from "../context/TodoContext";
import { Layout } from "../components/Layout";
import { Card } from "../components/ui/Card";
import { Header } from "../components/Header";
import { AddTodo } from "../components/AddTodo";
import { FilterBar } from "../components/FilterBar";
import { TodoList } from "../components/TodoList";

export const Todo = () => {
  return (
    <TodoProvider>
      <Layout>
        <Header />
        <Card className="min-h-[600px] flex flex-col">
          <AddTodo />
          <FilterBar />
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <TodoList />
          </div>
        </Card>
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Press Enter to add a task</p>
        </div>
      </Layout>
    </TodoProvider>
  );
};


"use client";

import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoLists from "./components/TodoLists";
import { Todo } from "./types/todo.types";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAdd = (todo: Todo) => {
    setTodos((prev) => [...prev, todo]);
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">🚀 Todo App</h1>
        <TodoForm onAdd={handleAdd} />
        <TodoLists
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}

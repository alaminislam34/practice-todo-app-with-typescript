"use client";

import React, { useState } from "react";
import { Todo } from "../types/todo.types";

export interface TodoFormProps {
  onAdd: (todo: Todo) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAdd }) => {
    const [text, setText] = useState("")
    const handleSubmit =(e: React.FormEvent)=>{
        e.preventDefault()
        if(!text.trim()) return;
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            text,
            completed: false
        }
        onAdd(newTodo)
        setText("")
    }
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="✍️ Add a new task..."
        className="flex-1 px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        className="px-5 py-2 bg-blue-600 text-white font-medium rounded-2xl shadow hover:bg-blue-700 transition"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
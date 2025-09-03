"use client";

import React from "react";
import { Todo } from "../types/todo.types";

export interface TodoItemsProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItems: React.FC<TodoItemsProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="flex items-center justify-between bg-white shadow p-3 rounded-2xl border mb-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-blue-600 rounded"
        />
        <span
          className={`text-lg ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="px-3 py-1 bg-red-500 text-white text-sm rounded-2xl hover:bg-red-600 transition"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItems;

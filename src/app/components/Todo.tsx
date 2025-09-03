"use client";
import React, { useState } from "react";
import type { Todo } from "../types/todo.types";
import { BiEdit } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";

function Todo() {
  const [text, setText] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);

  //   handle submit function
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos((prev) => [...todos, newTodo]);
    setText("");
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

  const handleEdit = (id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex items-center flex-row gap-4 justify-center"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="type here..."
          className="py-3 px-6 rounded-2xl border border-black/20 hover:outline-green-600 focus:border-green-600 w-2/3"
        />
        <button
          type="submit"
          className="py-3 w-1/3 rounded-2xl bg-green-600 text-white hover:bg-white hover:text-green-600 border border-green-600 cursor-pointer duration-300"
        >
          Add
        </button>
      </form>
      {/* todo list */}
      <div className="py-6">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`${
              todo.completed ? "bg-green-200" : ""
            } flex flex-row justify-between items-center py-3 px-6 rounded-2xl shadow`}
          >
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
                className="peer hidden"
              />
              <span className="w-5 h-5 flex items-center justify-center border-2 border-green-600 rounded-md peer-checked:bg-green-600 peer-checked:text-white">
                ✓
              </span>
            </label>
            {isEdit ? (
              <input
                className="py-1.5 px-3 rounded-2xl shadow-inner focus:outline-none border border-black/5"
                type="text"
                value={todo.text}
                onChange={(e) => handleEdit(todo.id, e.target.value)}
              />
            ) : (
              <p>{todo.text}</p>
            )}

            <div className="flex flex-row items-center justify-center gap-2">
              <button
                onClick={() => setIsEdit(!isEdit)}
                className="cursor-pointer"
              >
                {isEdit ? (
                  <RxCross2 className="text-2xl text-red-500" />
                ) : (
                  <BiEdit className="text-2xl" />
                )}
              </button>
              <button
                onClick={() => handleDelete(todo.id)}
                className="cursor-pointer text-red-500"
              >
                <MdDelete className="text-2xl" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;
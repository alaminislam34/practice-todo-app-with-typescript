import React from "react";
import { Todo } from "../types/todo.types";
import TodoItems from "./TodoItems";

export interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoLists: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
    if(todos.length === 0)
        return <p className="text-center text-gray-500">No tasks yet</p>
  return (
    <div>
      {todos.map((todo) => (
        <TodoItems
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TodoLists;

"use client";

import Todo from "./components/Todo";

export default function Home() {

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg space-y-6">
        <h1 className="text-2xl font-bold text-gray-700 text-center py-6">Add your todo</h1>
          <Todo/>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";
import ThemeToggle from "./components/ThemeToggle";

interface TodoType {
  text: string;
  completed: boolean;
}

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [streak, setStreak] = useState(0);
  const [dark, setDark] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos") || "[]");
    if (saved.length > 0) {
      setTimeout(() => setTodos(saved), 0); // Avoid synchronous setState
    }
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTodo: TodoType = {
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };


  const deleteTask = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const updateTask = (index: number, newTask: string) => {
    const updated = [...todos];
    updated[index].text = newTask;
    setTodos(updated);
  };

  // ⭐ NEW FUNCTION — Toggle Completed
  const toggleCompleted = (index: number) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  return (
    <div className={`min-h-screen ${dark ? 'bg-gray-900 text-white' : 'bg-white text-black'} px-4 py-10 flex items-center justify-center`}>
      <div className="max-w-xl w-full card p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
              <span>📝</span> To-Do List
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-base italic animate-fade-in">“Small steps every day lead to big results.”</p>
            <div className="mt-2 text-green-500 dark:text-green-300 font-semibold text-lg animate-bounce">🔥 Streak: {streak} days</div>
          </div>
          <ThemeToggle dark={dark} setDark={setDark} />
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-7">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="w-full border-2 border-blue-200 dark:border-blue-700 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white transition-all duration-150"
            placeholder="What do you need to do?"
          />
          <button
            onClick={addTask}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-lg shadow hover:bg-blue-700 transition-all duration-150"
          >
            Add
          </button>

        </div>

        {/* Task counts */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-700 dark:text-gray-300 text-base">
            {todos.length === 0 ? "No tasks yet!" : `${todos.filter(t => !t.completed).length} active, ${todos.filter(t => t.completed).length} completed`}
          </span>
          <span className="text-xs text-gray-400">{todos.length} total</span>
        </div>

        {/* Todo List */}
        <div>
          {todos.length === 0 ? (
            <div className="text-center py-12 text-gray-400 dark:text-gray-600 animate-pulse">
              <span className="text-5xl">✨</span>
              <div className="mt-2 text-lg">Add your first task above!</div>
            </div>
          ) : (
            todos.map((todo, index) => (
              <TodoItem
                key={index}
                task={todo}
                index={index}
                onDelete={deleteTask}
                onUpdate={updateTask}
                onToggleCompleted={toggleCompleted}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

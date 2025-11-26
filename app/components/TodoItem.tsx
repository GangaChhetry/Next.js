"use client";
import { useState } from "react";

export default function TodoItem({ task, index, onDelete, onUpdate, onToggleCompleted }: any) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);
  const [showConfetti, setShowConfetti] = useState(false);

  // Confetti colors
  const confettiColors = ["#34d399", "#fbbf24", "#60a5fa", "#f472b6", "#a78bfa"];

  // Handle tick animation and confetti
  const handleToggle = () => {
    if (!task.completed) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 900);
    }
    onToggleCompleted(index);
  };

  return (
    <div
      className={`relative flex items-center justify-between p-4 rounded-xl mb-4 shadow card transition-all duration-300 ${task.completed ? "border-l-4 border-green-400 bg-green-50 dark:bg-green-900" : "bg-gray-50 dark:bg-gray-800"}`}
    >
      {/* Animated Tick Button */}
      <button
        className={`tick-btn ${task.completed ? "bg-green-400" : "bg-gray-200 dark:bg-gray-700"}`}
        onClick={handleToggle}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        <svg
          className="tick-icon"
          style={{ stroke: task.completed ? "#fff" : "#bbb", transform: task.completed ? "scale(1.2)" : "scale(1)" }}
          viewBox="0 0 20 20"
        >
          <polyline
            points="5 11 9 15 15 7"
            style={{
              opacity: task.completed ? 1 : 0,
              transition: "opacity .25s, stroke .25s"
            }}
          />
        </svg>
        {/* Confetti burst */}
        {showConfetti && (
          <span style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
            {confettiColors.map((c, i) => (
              <span
                key={i}
                className="confetti"
                style={{
                  left: `${10 + i * 6}px`,
                  top: `${10 - i * 2}px`,
                  background: c,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </span>
        )}
      </button>

      {/* Task text or input */}
      <div className="flex-1 mx-4">
        {!isEditing ? (
          <p
            className={`text-lg font-medium dark:text-white transition-all duration-200 ${
              task.completed ? "line-through text-green-500 dark:text-green-300 opacity-70" : "text-gray-800 dark:text-gray-100"
            }`}
          >
            {task.text}
          </p>
        ) : (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-1 rounded border focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:text-white"
            autoFocus
          />
        )}
      </div>

      {/* Edit / Save */}
      <button
        onClick={() => {
          if (isEditing) onUpdate(index, text);
          setIsEditing(!isEditing);
        }}
        className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors duration-150 ml-1 ${isEditing ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300"}`}
      >
        {isEditing ? "Save" : "Edit"}
      </button>

      {/* Delete */}
      <button
        onClick={() => onDelete(index)}
        className="px-3 py-1 rounded-lg text-sm font-semibold bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 ml-2 transition-colors duration-150"
      >
        Delete
      </button>
    </div>
  );
}

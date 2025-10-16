import { motion, AnimatePresence } from "motion/react";
import { TodoItem } from "./TodoItem";

export function TodoList({ todos, onToggleComplete, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">📝 Belum ada tugas</p>
        <p className="text-gray-400">Tambahkan tugas pertama Kamu!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggleComplete={onToggleComplete}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

import { Header } from "./components/Header";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./index.css";

function App() {
  // State untuk todos menggunakan custom hook localStorage
  const [todos, setTodos] = useLocalStorage("todos", []);

  // Tambah todo baru
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // ID unik berdasarkan timestamp
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  // Toggle status completed
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Hapus todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Form untuk menambah todo */}
        <TodoForm onAddTodo={addTodo} />

        {/* Daftar todo */}
        <TodoList
          todos={todos}
          onToggleComplete={toggleComplete}
          onDelete={deleteTodo}
        />

        {/* Stats */}
        <div className="mt-8 p-4 bg-white rounded-lg shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">📊 Statistik</h3>
          <div className="flex gap-4 text-sm">
            <span className="text-blue-600">Total: {todos.length}</span>
            <span className="text-green-600">
              Selesai: {todos.filter((t) => t.completed).length}
            </span>
            <span className="text-orange-600">
              Belum: {todos.filter((t) => !t.completed).length}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { StatsCard } from '../components/StatsCard';
import { SearchBar } from '../components/SearchBar';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { useLocalStorage, useLocalStorageTheme } from '../hooks/useLocalStorage';
import { 
  generateId, 
  filterTodos, 
  calculateStats 
} from '../utils/helpers';
import { 
  ListTodo, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

export function Home() {
  const [todos, setTodos] = useLocalStorage('cooking-todos', []);
  const [theme, setTheme] = useLocalStorageTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const addTodo = (todoData) => {
    const newTodo = {
      id: generateId(),
      ...todoData,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, updates) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const filteredTodos = filterTodos(todos, searchQuery);
  const stats = calculateStats(todos);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Tasks"
            value={stats.total}
            icon={ListTodo}
            color="blue"
            delay={0}
          />
          <StatsCard
            title="Active Tasks"
            value={stats.active}
            icon={Clock}
            color="purple"
            delay={0.1}
          />
          <StatsCard
            title="Completed Tasks"
            value={stats.completed}
            icon={CheckCircle2}
            color="green"
            delay={0.2}
          />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>

        {/* Todo Form */}
        <div className="mb-6">
          <TodoForm onAddTodo={addTodo} />
        </div>

        {/* Todo List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            searchQuery={searchQuery}
          />
        </motion.div>
      </main>
    </div>
  );
}

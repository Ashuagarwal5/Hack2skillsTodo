// Generate unique ID for todos
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Format date to readable string
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

// Check if date is overdue
export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

// Filter todos by search query
export const filterTodos = (todos, searchQuery) => {
  if (!searchQuery.trim()) return todos;
  const query = searchQuery.toLowerCase();
  return todos.filter(todo => 
    todo.title.toLowerCase().includes(query) ||
    (todo.category && todo.category.toLowerCase().includes(query)) ||
    (todo.priority && todo.priority.toLowerCase().includes(query))
  );
};

// Get priority color
export const getPriorityColor = (priority) => {
  const colors = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  };
  return colors[priority] || '';
};

// Get category icon
export const getCategoryIcon = (category) => {
  const icons = {
    breakfast: '🍳',
    lunch: '🍱',
    dinner: '🍽️',
    desserts: '🍰',
    snacks: '🍿'
  };
  return icons[category] || '🍴';
};

// Calculate statistics
export const calculateStats = (todos) => {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const active = total - completed;
  
  return {
    total,
    active,
    completed
  };
};

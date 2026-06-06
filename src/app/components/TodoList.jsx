import { motion, AnimatePresence } from 'motion/react';
import { TodoItem } from './TodoItem';
import { UtensilsCrossed } from 'lucide-react';

export function TodoList({ todos, onToggle, onDelete, onEdit, searchQuery }) {
  if (todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <motion.div
          animate={{ 
            rotate: [0, -10, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="inline-block text-gray-300 dark:text-gray-600 mb-4"
        >
          <UtensilsCrossed size={64} />
        </motion.div>
        <h3 className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-2">
          {searchQuery ? 'No tasks found' : 'No cooking tasks yet'}
        </h3>
        <p className="text-gray-400 dark:text-gray-500">
          {searchQuery 
            ? 'Try adjusting your search terms' 
            : 'Add your first task to get started!'}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

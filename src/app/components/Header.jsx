import { motion } from 'motion/react';
import { ChefHat, Moon, Sun } from 'lucide-react';

export function Header({ theme, toggleTheme }) {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-orange-600 dark:to-red-700 text-white py-6 px-4 shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <ChefHat size={32} />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold">Cooking Todo List</h1>
            <p className="text-orange-100 text-sm">Organize your culinary journey</p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>
      </div>
    </motion.header>
  );
}

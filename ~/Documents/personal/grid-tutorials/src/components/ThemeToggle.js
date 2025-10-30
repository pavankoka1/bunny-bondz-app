'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MdDarkMode, MdLightMode } from 'react-icons/md';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-14 h-8 rounded-full bg-gray-300 dark:bg-gray-700"></div>
    );
  }

  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative flex items-center w-14 h-8 rounded-full p-1 transition-colors duration-300 bg-purple-600 dark:bg-purple-800"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute top-0.5 left-0.5 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-lg"
        animate={{
          x: isDark ? 0 : 26,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      >
        {isDark ? (
          <MdDarkMode className="text-purple-900" size={16} />
        ) : (
          <MdLightMode className="text-yellow-500" size={16} />
        )}
      </motion.div>
    </motion.button>
  );
}


import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeType = 'dark' | 'jolly' | null;

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  themeClasses: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>(null);

  const getThemeClasses = (currentTheme: ThemeType): string => {
    switch (currentTheme) {
      case 'dark':
        return 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-blue-100';
      case 'jolly':
        return 'bg-gradient-to-br from-orange-100 via-yellow-100 to-pink-100 text-orange-900';
      default:
        return 'bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900';
    }
  };

  const themeClasses = getThemeClasses(theme);

  useEffect(() => {
    if (theme) {
      document.documentElement.className = theme === 'dark' ? 'dark' : 'light';
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeClasses }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
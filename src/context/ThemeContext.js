import React, { createContext, useState, useContext } from 'react';
import { lightTheme, darkTheme } from '../theme/themes';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState('light');
  const toggleTheme = () =>
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));

  const theme = themeMode === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ theme, themeMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

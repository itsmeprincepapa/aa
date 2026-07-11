// src/hooks/useDarkMode.ts
import { useContext } from 'react';
import { ThemeContext, ThemeContextType } from '../context/ThemeContext';

export function useDarkMode(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useDarkMode doit être utilisé à l'intérieur d'un ThemeProvider");
  }
  return context;
}

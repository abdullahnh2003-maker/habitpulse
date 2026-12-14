import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) {
        return JSON.parse(saved);
      }
      return typeof initialValue === "function" ? initialValue() : initialValue;
    } catch (error) {
      console.error("Gagal membaca localStorage:", error);
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Gagal menyimpan ke localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
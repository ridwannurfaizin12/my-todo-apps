import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // State untuk menyimpan value
  const [value, setValue] = useState(() => {
    try {
      // Coba ambil dari localStorage
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // Effect untuk update localStorage ketika value berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  }, [key, value]);

  return [value, setValue];
}

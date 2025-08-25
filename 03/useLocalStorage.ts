import { useState } from "react";

interface JournalEntry {
    content: string;
    date: string;
  }

  const initialState: JournalEntry[] = [];


  export function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(() => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch (error) {
        console.error(error);
        return initialValue;
      }
    });
  

    const setValue = (value: T | ((prev: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
  
        setStoredValue(valueToStore);
        localStorage.setItem(key, JSON.stringify(valueToStore)); 
      } catch (error) {
        console.error(error);
      }
    };
  
    return [storedValue, setValue] as const;
  }
  
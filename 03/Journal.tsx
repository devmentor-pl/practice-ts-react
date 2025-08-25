import React, { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

interface JournalEntry {
  content: string;
  date: string;
}

const Journal = () => {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>("journal", []);
  const [newContent, setNewContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const newEntry: JournalEntry = {
      content: newContent,
      date: new Date().toISOString(),
    };

    setEntries([...entries, newEntry]);
    setNewContent("");
  };

  const handleDelete = (index: number) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
  };

  return (
    <div>
      <h2>Dziennik</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="Napisz coś..."
          rows={4}
          style={{ width: "100%" }}
        />
        <button type="submit">Dodaj wpis</button>
      </form>

      <ul>
        {entries.map((entry, index) => (
          <li key={index}>
            <p>{entry.content}</p>
            <small>{new Date(entry.date).toLocaleString()}</small>
            <br />
            <button onClick={() => handleDelete(index)}>Usuń</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Journal;

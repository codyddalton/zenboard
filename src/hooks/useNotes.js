import { useEffect, useState } from "react";
import { createNote } from "../utils/noteModel";

export function useNotes() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("zen-notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("zen-notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(content, tags = []) {
    setNotes((prev) => {
      const maxOrder = prev.reduce((m, n) => Math.max(m, n.order ?? 0), 0);
      const nextOrder = maxOrder + 1;
      return [...prev, createNote(content, tags, nextOrder)];
    });
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function updateNote(id, updatedFields) {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updatedFields } : note))
    );
  }

  function togglePin(id) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  }

  // Swaps "order" between two notes (and refuses pinned/unpinned crossing)
  function reorderNotes(id1, id2) {
    setNotes((prev) => {
      const a = prev.find((n) => n.id === id1);
      const b = prev.find((n) => n.id === id2);
      if (!a || !b) return prev;
      if (a.pinned !== b.pinned) return prev;

      return prev.map((n) => {
        if (n.id === id1) return { ...n, order: b.order };
        if (n.id === id2) return { ...n, order: a.order };
        return n;
      });
    });
  }

  return { notes, addNote, deleteNote, updateNote, reorderNotes, togglePin };
}

import { useEffect, useMemo, useState } from "react";
import { useNotes } from "./hooks/useNotes";

import Home from "./Home";
import AddNote from "./components/AddNote";
import EditModal from "./components/EditModal";
import NoteBoard from "./components/NoteBoard";
import SearchBar from "./components/SearchBar";
import TagFilter from "./components/TagFilter";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("zen-theme") || "light");
  const [entered, setEntered] = useState(false);

  const { notes, addNote, updateNote, deleteNote, reorderNotes, togglePin } = useNotes();

  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function changeTheme(nextTheme) {
    setTheme(nextTheme);
    localStorage.setItem("zen-theme", nextTheme);
  }

  function handleTagClick(tag) {
    if (tag === "__CLEAR__") {
      setSelectedTags([]);
      return;
    }

    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  const allTags = useMemo(() => {
    const tags = notes.flatMap((n) => (Array.isArray(n.tags) ? n.tags : []));
    return [...new Set(tags)];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();

    return notes
      .filter((note) => {
        const noteTags = Array.isArray(note.tags) ? note.tags : [];
        const matchesSearch = (note.content ?? "").toLowerCase().includes(q);

        const matchesTag =
          selectedTags.length === 0 || selectedTags.every((t) => noteTags.includes(t));

        return matchesSearch && matchesTag;
      })
      .sort((a, b) => (b.pinned - a.pinned) || ((a.order ?? 0) - (b.order ?? 0)));
  }, [notes, search, selectedTags]);

  if (!entered) {
    return <Home onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="app">
      <div className="logo-container">
        <img src="/light-logo.png" alt="ZenBoard Logo Light" className="logo light-logo" />
        <img src="/dark-logo.png" alt="ZenBoard Logo Dark" className="logo dark-logo" />
      </div>

      <h1>ZenBoard</h1>

      <div className="theme-toggle-icons">
        <img
          src="/images/light-mode.png"
          alt="Light Mode"
          className={`theme-icon ${theme === "light" ? "active" : ""}`}
          onClick={() => changeTheme("light")}
        />
        <img
          src="/images/dark-mode.png"
          alt="Dark Mode"
          className={`theme-icon ${theme === "dark" ? "active" : ""}`}
          onClick={() => changeTheme("dark")}
        />
      </div>

      <SearchBar value={search} onChange={setSearch} />

      <TagFilter tags={allTags} selectedTags={selectedTags} onSelectTag={handleTagClick} />

      <AddNote onAdd={addNote} />

      <NoteBoard
        notes={filteredNotes}
        onReorder={reorderNotes}
        onTogglePin={togglePin}
        onTagClick={handleTagClick}
        openEdit={setEditingNote}
      />

      {editingNote && (
        <EditModal
          note={editingNote}
          onSave={(updatedNote) => {
            updateNote(updatedNote.id, updatedNote);
            setEditingNote(null);
          }}
          onClose={() => setEditingNote(null)}
          onDelete={(id) => {
            deleteNote(id);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
}

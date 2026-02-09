import { useState } from "react";

export default function AddNote({ onAdd }) {
  const [showForm, setShowForm] = useState(false);
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");

  function reset() {
    setContent("");
    setTagInput("");
    setShowForm(false);
  }

  function handleSave() {
    if (!content.trim()) return;

    const tags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onAdd(content, tags);
    reset();
  }

  return (
    <div className="add-note-area">
      {!showForm && (
        <button className="add-butn" type="button" onClick={() => setShowForm(true)}>
          + Add Note
        </button>
      )}

      {showForm && (
        <div className="add-note-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note..."
          />

          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="tag-input"
          />

          <div className="add-note-buttons">
            <button type="button" onClick={handleSave}>
              Save
            </button>
            <button type="button" onClick={reset}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

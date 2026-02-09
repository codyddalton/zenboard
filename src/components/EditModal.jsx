import { useState } from "react";

export default function EditModal({ note, onSave, onClose, onDelete }) {
  const [content, setContent] = useState(note.content ?? "");
  const [tags, setTags] = useState((note.tags ?? []).join(", "));

  function handleSave() {
    const updatedNote = {
      ...note,
      content,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    onSave(updatedNote);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ textAlign: "center" }}>Edit Note</h3>

        <textarea value={content} onChange={(e) => setContent(e.target.value)} />

        <label htmlFor="EditTags" style={{ textAlign: "center", width: "100%" }}>
          Tags:
        </label>

        <input
          id="EditTags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="tag1, tag2"
        />

        <div className="modal-buttons">
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="danger" onClick={() => onDelete(note.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

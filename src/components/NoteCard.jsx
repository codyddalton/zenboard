import { motion } from "framer-motion";

export default function NoteCard({
  note,
  onTogglePin,
  onTagClick,
  openEdit,

  moveNoteId,
  onStartMove,
  onMoveLeft,
  onMoveRight,
  onDoneMove,

  openMenuId,
  setOpenMenuId,
}) {
  const tags = Array.isArray(note.tags) ? note.tags : [];
  const isMoveMode = moveNoteId === note.id;

  const isMenuOpen = openMenuId === note.id;
  const isAnotherMenuOpen = openMenuId !== null && openMenuId !== note.id;

  return (
    <motion.div
      className={`note-card ${note.pinned ? "pinned-card" : ""} ${
        isMoveMode ? "note-moving" : ""
      }`}
      layout={!isMoveMode}
      onClick={() => setOpenMenuId(null)}
    >
      <div className="note-menu-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="note-menu-btn"
          disabled={isAnotherMenuOpen}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            setOpenMenuId(isMenuOpen ? null : note.id);
          }}
        >
          ⋮
        </button>

        {isMenuOpen && (
          <div
            className="note-menu-dropdown"
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(note.id);
                setOpenMenuId(null);
              }}
            >
              {note.pinned ? "Unpin" : "Pin"}
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenuId(null);
                openEdit(note);
              }}
            >
              Edit
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onStartMove(note.id);
                setOpenMenuId(null);
              }}
            >
              Move
            </button>

            <button
              type="button"
              className="danger"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenuId(null);
                openEdit(note);
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {note.pinned && (
        <div className="pin-float">
          <span className="pin-head" />
          <span className="pin-body" />
        </div>
      )}

      <div className="note-view">
        <p>{note.content}</p>

        <div className="tag-list">
          {tags.map((tag, i) => (
            <span
              key={`${tag}-${i}`}
              className="tag"
              onClick={(e) => {
                e.stopPropagation();
                onTagClick(tag);
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {isMoveMode && (
        <div className="move-controls" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => onMoveLeft(note.id)} aria-label="Move note left">
            +
          </button>

          <button type="button" onClick={() => onMoveRight(note.id)} aria-label="Move note right">
            -
          </button>

          <button type="button" onClick={onDoneMove}>
            Done
          </button>
        </div>
      )}
    </motion.div>
  );
}

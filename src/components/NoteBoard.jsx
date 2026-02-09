import { useEffect, useRef, useState } from "react";
import NoteCard from "./NoteCard";

export default function NoteBoard({ notes, onReorder, onTogglePin, onTagClick, openEdit }) {
  const boardRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [moveNoteId, setMoveNoteId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const navDisabled = moveNoteId !== null;
  const canGoLeft = !navDisabled && currentIndex > 0;
  const canGoRight = !navDisabled && currentIndex < notes.length - 1;

  // Close menu on outside click
  useEffect(() => {
    function handleWindowClick() {
      setOpenMenuId(null);
    }
    window.addEventListener("click", handleWindowClick);
    return () => window.removeEventListener("click", handleWindowClick);
  }, []);

  // Keep currentIndex valid when notes change
  useEffect(() => {
    if (currentIndex > notes.length - 1) {
      setCurrentIndex(Math.max(0, notes.length - 1));
    }
  }, [notes.length, currentIndex]);

  function scrollToIndex(index) {
    if (!boardRef.current) return;

    const maxIndex = notes.length - 1;
    const nextIndex = Math.max(0, Math.min(index, maxIndex));
    setCurrentIndex(nextIndex);

    const el = boardRef.current.children?.[nextIndex];
    if (el?.scrollIntoView) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function goLeft() {
    if (!canGoLeft) return;
    scrollToIndex(currentIndex - 1);
  }

  function goRight() {
    if (!canGoRight) return;
    scrollToIndex(currentIndex + 1);
  }

  function startMove(noteId) {
    setMoveNoteId(noteId);
    const idx = notes.findIndex((n) => n.id === noteId);
    if (idx !== -1) scrollToIndex(idx);
  }

  function doneMove() {
    setMoveNoteId(null);
  }

  function moveLeft(noteId) {
    const idx = notes.findIndex((n) => n.id === noteId);
    if (idx <= 0) return;

    const dragged = notes[idx];
    const neighbor = notes[idx - 1];
    if (dragged.pinned !== neighbor.pinned) return;

    onReorder(dragged.id, neighbor.id);
    scrollToIndex(idx - 1);
  }

  function moveRight(noteId) {
    const idx = notes.findIndex((n) => n.id === noteId);
    if (idx === -1 || idx >= notes.length - 1) return;

    const dragged = notes[idx];
    const neighbor = notes[idx + 1];
    if (dragged.pinned !== neighbor.pinned) return;

    onReorder(dragged.id, neighbor.id);
    scrollToIndex(idx + 1);
  }

  // Keyboard nav
  useEffect(() => {
    function handleKey(e) {
      if (navDisabled) return;
      if (e.key === "ArrowLeft") goLeft();
      if (e.key === "ArrowRight") goRight();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navDisabled, canGoLeft, canGoRight, currentIndex, notes.length]);

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <p className="No-notes">No notes yet...</p>
      </div>
    );
  }

  return (
    <div className="note-board-wrapper">
      <button
        type="button"
        className="scroll-btn left"
        onClick={goLeft}
        disabled={!canGoLeft}
        aria-disabled={!canGoLeft}
      >
        ‹
      </button>

      <div className="note-board-viewport">
        <div className="note-board" ref={boardRef}>
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onTogglePin={onTogglePin}
              onTagClick={onTagClick}
              openEdit={openEdit}
              moveNoteId={moveNoteId}
              onStartMove={startMove}
              onMoveLeft={moveLeft}
              onMoveRight={moveRight}
              onDoneMove={doneMove}
              openMenuId={openMenuId}
              setOpenMenuId={setOpenMenuId}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="scroll-btn right"
        onClick={goRight}
        disabled={!canGoRight}
        aria-disabled={!canGoRight}
      >
        ›
      </button>
    </div>
  );
}

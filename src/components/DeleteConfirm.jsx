export default function DeleteConfirm({ onCancel, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <h3>Delete this note?</h3>
        <p>This action cannot be undone.</p>

        <div className="modal-buttons">
          <button onClick={onCancel}>Cancel</button>
          <button className="danger" onClick={onConfirm}>Yes, delete</button>
        </div>
      </div>
    </div>
  );
}

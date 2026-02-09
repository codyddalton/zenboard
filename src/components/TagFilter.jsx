export default function TagFilter({ tags, selectedTags, onSelectTag }) {
  const isSelected = (tag) => selectedTags.includes(tag);

  return (
    <div className="tag-filter">
      <p>
        <strong>Tags:</strong>
      </p>

      <div className="tag-filter-list">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`tag-filter-btn ${isSelected(tag) ? "active-tag" : ""}`}
            onClick={() => onSelectTag(tag)}
          >
            {tag}
          </button>
        ))}

        {selectedTags.length > 0 && (
          <button
            type="button"
            className="clear-tag-btn"
            onClick={() => onSelectTag("__CLEAR__")}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

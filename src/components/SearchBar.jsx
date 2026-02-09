export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      className="search-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <input
      type="search"
      className="search-input"
      value={searchQuery}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Search recipes..."
      aria-label="Search recipes"
    />
  );
}
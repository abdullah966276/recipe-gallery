export default function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  return (
    <div className="tabs" role="tablist" aria-label="Recipe categories">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={activeCategory === category ? "tab active" : "tab"}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
import { useMemo, useState } from "react";
import { CATEGORIES, RECIPES } from "./data/recipes";
import SearchBar from "./components/SearchBar";
import CategoryTabs from "./components/CategoryTabs";
import Gallery from "./components/Gallery";
import "./styles/gallery.css";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return RECIPES.filter((recipe) => {
      const matchesCategory =
        activeCategory === "All" || recipe.category === activeCategory;
      const matchesSearch = recipe.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <>
      <header className="gallery-header">
        <h1>Recipe Gallery</h1>
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <CategoryTabs
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </header>
      <Gallery recipes={filteredRecipes} />
    </>
  );
}

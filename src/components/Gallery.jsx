import RecipeCard from "./RecipeCard";

export default function Gallery({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return <p className="empty">No recipes found</p>;
  }

  return (
    <section className="gallery" aria-label="Recipes">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </section>
  );
}
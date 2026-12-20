export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe">
      <div
        className="recipe_img"
        style={{ backgroundImage: `url(${recipe.image})` }}
        role="img"
        aria-label={recipe.title}
      />
      <div className="recipe_body">
        <h3 className="recipe_title">{recipe.title}</h3>
        <p className="recipe_meta">
          {recipe.category} • {recipe.time}
        </p>
      </div>
    </article>
  );
}
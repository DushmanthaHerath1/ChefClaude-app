import React from "react";

function IngredientList({ ingredientItems }) {
  // const ingredients = [
  //   "Parmesan",
  //   "Origano",
  //   "Weat floar",
  //   "Basil",
  //   "Ketchup",
  //   "Moserella",
  // ];

  // const [ingredientItems, setIngredientitems] = React.useState([]);

  // const AddIngredient = () => {
  //   setIngredientitems((previngredient) => {
  //     return [...previngredient, ingredients[previngredient.length]];
  //   });
  // };

  const IngredientElement = ingredientItems.map((ingredient, index) => {
    return <li key={index}>{ingredient}</li>;
  });

  const [recipeShown, setRecipeShown] = React.useState(false);

  const getRecipe = () => {
    setRecipeShown((prevState) => !prevState);
    console.log(recipeShown);
  };

  return (
    <>
      {ingredientItems.length > 0 && (
        <section aria-live="polite" className="ingredient-section">
          <h2>Ingredients on Hand:</h2>
          <div className="ingredient-list-container">
            <ul className="ingredients-list" aria-live="polite">
              {IngredientElement}
            </ul>
          </div>
          {ingredientItems.length > 3 && (
            <div className="get-recipe-container">
              <div>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button onClick={getRecipe}>Get a Recipie</button>
            </div>
          )}
        </section>
      )}
      <section>
        {recipeShown && (
          <div class="recipe-content-container">
            <h2>Neapolitan Pizza</h2>
            <div class="recipe-summary">
              <p>
                Hmmm.... based on the ingredients on your hand right now, I
                suggest you to make a delicious{" "}
                <strong>Neapolitan Pizza!</strong> it's known as a classic
                Italian pizza known for its thin, soft crust and simple, fresh
                ingredients. The key is a short cooking time at a very high
                temperature.
              </p>
            </div>
            <div class="recipe-sections">
              <div class="recipe-section">
                <h3>Ingredients</h3>
                <ul class="ingredient-list-recipe">
                  <li>1.5 cups (355ml) warm water</li>
                  <li>1 teaspoon active dry yeast</li>
                  <li>1 teaspoon salt</li>
                  <li>3.5 cups (420g) "00" flour</li>
                  <li>2 tablespoons olive oil</li>
                  <li>1 (14-ounce) can crushed San Marzano tomatoes</li>
                  <li>8 ounces fresh mozzarella, sliced</li>
                  <li>Fresh basil leaves</li>
                  <li>Optional: a drizzle of olive oil for finishing</li>
                </ul>
              </div>
              <div class="recipe-section">
                <h3>Instructions</h3>
                <ol class="instructions-list, ingredient-list-recipe">
                  <li>
                    <b>Prepare the Dough:</b> In a large bowl, dissolve yeast in
                    warm water and let it sit for 5 minutes. Stir in salt and
                    olive oil. Gradually add the "00" flour, mixing until a
                    sticky dough forms.
                  </li>
                  <li>
                    <b>Knead and Rise:</b> Turn the dough onto a floured surface
                    and knead for 5-7 minutes until smooth. Form into a ball,
                    place in an oiled bowl, cover, and let rise in a warm place
                    for 1-2 hours, or until doubled in size.
                  </li>
                  <li>
                    <b>Preheat Oven:</b> Place a pizza stone or baking steel on
                    the middle rack of your oven and preheat to the highest
                    possible temperature (500°F / 260°C or higher) for at least
                    45-60 minutes.
                  </li>
                  <li>
                    <b>Shape the Pizza:</b> Gently punch down the dough and
                    divide it into two equal parts. On a lightly floured
                    surface, carefully stretch each piece into a 10-12 inch
                    circle, being careful not to overwork the dough.
                  </li>
                  <li>
                    <b>Add Toppings:</b> Transfer the dough to a pizza peel or a
                    piece of parchment paper. Spread a thin layer of crushed
                    tomatoes, leaving a 1-inch border. Distribute mozzarella
                    slices and a few basil leaves over the sauce.
                  </li>
                  <li>
                    <b>Bake:</b> Slide the pizza onto the preheated stone or
                    steel. Bake for 5-8 minutes, or until the crust is golden
                    and the cheese is bubbly and lightly browned.
                  </li>
                  <li>
                    <b>Serve:</b> Carefully remove from the oven. Garnish with
                    fresh basil and a drizzle of olive oil. Slice and serve
                    immediately.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default IngredientList;

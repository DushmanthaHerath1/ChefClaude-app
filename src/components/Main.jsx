import React from "react";
import IngredientList from "./IngredientList";
import SearchBar from "./SearchBar";

function Main() {
  const [ingredientItems, setIngredientitems] = React.useState([]);

  const AddIngredient = (newIngredient) => {
    setIngredientitems((previngredient) => {
      return [...previngredient, newIngredient];
    });
  };

  return (
    <>
      <div className="main-container">
        <SearchBar onAddIngredient={AddIngredient} />
        <IngredientList ingredientItems={ingredientItems} />
      </div>
    </>
  );
}

export default Main;

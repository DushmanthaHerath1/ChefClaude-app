import React from "react";

//method used in react 18
function SearchBar({ onAddIngredient }) {
  // const handleSubmit = (event) => {
  //   event.preventDefault();
  //   const formdata = new FormData(event.currentTarget);
  //   const newIngredient = formdata.get("ingredient");
  //   if (newIngredient) {
  //     onAddIngredient(newIngredient);
  //   }
  //   event.currentTarget.reset();
  // };

  // with features of react 19
  const handleSubmit = (formData) => {
    // event.preventDefault();
    const newIngredient = formData.get("ingredient");
    onAddIngredient(newIngredient);
  };

  return (
    <form action={handleSubmit} className="add-ingredient-form">
      <input
        aria-label="Ingredients"
        type="text"
        placeholder="E.g Origano"
        className="search-input"
        name="ingredient"
      />
      <button type="submit">Add ingredient</button>
    </form>
  );
}

export default SearchBar;

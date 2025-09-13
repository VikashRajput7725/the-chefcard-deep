import React, { useState } from "react";
import "./App.css";
import dishes from "./data/mockDishes"; // ✅ Corrected import

/* -------------------- Dish Card -------------------- */
const DishCard = ({
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) => {
  return (
    <div className={`dish-card ${isSelected ? "selected" : ""}`}>
      <div className="dish-image">
        <img src={dish.image} alt={dish.name} />
        <div
          className={`dish-badge ${dish.type === "VEG" ? "veg" : "non-veg"}`}
        >
          {dish.type}
        </div>

        {/* Badge for selected dish */}
        {isSelected && <div className="selected-badge">Selected</div>}
      </div>

      <div className="dish-content">
        <h3 className="dish-title">{dish.name}</h3>
        <p className="dish-description">{dish.description}</p>

        <div className="dish-meta">
          <span className="dish-category">{dish.mealType}</span>
        </div>

        <div className="dish-actions">
          {isSelected ? (
            <button
              className="btn btn-danger ripple"
              onClick={() => onRemoveDish(dish.id)}
            >
              Remove
            </button>
          ) : (
            <button
              className="btn btn-success ripple"
              onClick={() => onAddDish(dish.id)}
            >
              Add
            </button>
          )}

          <button
            className="btn btn-secondary ripple"
            onClick={() => onViewIngredients(dish)}
          >
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------- Dish List -------------------- */
const DishList = ({
  dishes,
  selectedDishes,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) => {
  return (
    <div className="dish-list">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
};

/* -------------------- Filters -------------------- */
const Filters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
}) => {
  return (
    <div className="filters">
      <div className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-tab ripple ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="search-filter">
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="veg-filter">
        <label className="toggle-label">
          <div className="toggle-switch">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => onVegOnlyChange(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </div>
          <span className="toggle-text">Veg Only</span>
        </label>
      </div>
    </div>
  );
};

/* -------------------- Ingredient Modal -------------------- */
const IngredientModal = ({ dish, onClose }) => {
  if (!dish) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn ripple" onClick={onClose}>
          ×
        </button>

        <div className="modal-header">
          <h2 className="modal-title">{dish.name}</h2>
          <p className="modal-description">{dish.description}</p>
        </div>

        <div className="ingredients-section">
          <h3 className="ingredients-title">Ingredients</h3>
          <ul className="ingredients-list">
            {dish.ingredients.map((ingredient, index) => (
              <li key={index} className="ingredient-item">
                <span className="ingredient-name">{ingredient.name}</span>
                <span className="ingredient-quantity">
                  {ingredient.quantity}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-actions">
          <button className="btn btn-primary ripple" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------- Selected Dishes Menu -------------------- */
const SelectedDishesMenu = ({ selectedDishes, dishes, onRemoveDish }) => {
  const selectedItems = dishes.filter((dish) =>
    selectedDishes.includes(dish.id)
  );

  if (selectedItems.length === 0) {
    return (
      <div className="selected-menu empty">
        <p>No dishes selected yet.</p>
      </div>
    );
  }

  return (
    <div className="selected-menu">
      <h3 className="selected-menu-title">Selected Dishes</h3>
      <ul className="selected-list">
        {selectedItems.map((dish) => (
          <li key={dish.id} className="selected-item">
            <img src={dish.image} alt={dish.name} className="selected-thumb" />
            <div className="selected-info">
              <span className="selected-name">{dish.name}</span>
              <span className={`selected-type ${dish.type.toLowerCase()}`}>
                {dish.type}
              </span>
            </div>
            <button
              className="btn btn-danger btn-sm ripple"
              onClick={() => onRemoveDish(dish.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* -------------------- Main App -------------------- */
function App() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  const categories = ["ALL", "STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory =
      selectedCategory === "ALL" || dish.mealType === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVeg = !vegOnly || dish.type === "VEG";

    return matchesCategory && matchesSearch && matchesVeg;
  });

  const handleAddDish = (dishId) => {
    if (!selectedDishes.includes(dishId)) {
      setSelectedDishes([...selectedDishes, dishId]);
    }
  };

  const handleRemoveDish = (dishId) => {
    setSelectedDishes(selectedDishes.filter((id) => id !== dishId));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentDish(null);
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Party Menu Selection</h1>
      </div>

      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      <div className="summary">
        <h3>Selected Dishes: {selectedDishes.length}</h3>
      </div>

      <div className="main-content">
        <DishList
          dishes={filteredDishes}
          selectedDishes={selectedDishes}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          onViewIngredients={handleViewIngredients}
        />

        <SelectedDishesMenu
          selectedDishes={selectedDishes}
          dishes={dishes}
          onRemoveDish={handleRemoveDish}
        />
      </div>

      {isModalOpen && (
        <IngredientModal dish={currentDish} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;

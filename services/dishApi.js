// This file talks to the Filipino Food API.
// It also changes the API data into the same shape our CookMate screens already use.

// The main address of the Filipino Food API.
const BASE_URL = 'https://filipino-food-api.ryodgie.workers.dev/v1';

// Make the first letter of every word big. Example: 'soy sauce' becomes 'Soy Sauce'.
// The underscore is also removed. Example: 'cold_weather' becomes 'Cold Weather'.
const pretty = (text) =>
  text
    .replace(/_/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

// The API has many dish types, but CookMate only has 7 categories.
// This list connects each API type to one of our categories.
const typeToCategory = {
  main_dish: 'Main Dishes',
  rice_dish: 'Main Dishes',
  noodle_dish: 'Main Dishes',
  soup: 'Soups',
  dessert: 'Desserts',
  kakanin: 'Desserts',
  snack: 'Snacks',
  street_food: 'Snacks',
  bread_pastry: 'Snacks',
  appetizer: 'Appetizers',
  side_dish: 'Appetizers',
  condiment: 'Appetizers',
  breakfast: 'Breakfast',
  beverage: 'Drinks',
};

// Change one dish from the API into one CookMate recipe.
export function toRecipe(dish) {

  // Change the API types into CookMate categories (no repeats).
  const categories = [
    ...new Set(
      (dish.type || []).map((type) => typeToCategory[type] || 'Main Dishes')
    ),
  ];

  return {
    id: dish.id,
    name: dish.name,
    description: dish.description || '',

    // The first category is the one we show on the card.
    category: categories[0] || 'Main Dishes',

    // All categories are used by the Categories screen.
    categories: categories,

    ingredients: (dish.main_ingredients || []).map(pretty),
    cookingMethod: (dish.cooking_method || []).map(pretty),
    flavor: (dish.flavor_profile || []).map(pretty),
    occasion: (dish.occasion || []).map(pretty),
    tags: dish.tags || [],

    // The photo that matches the name of the dish.
    image: dish.image_url || null,
    imageCredit: dish.image_credit || '',
  };
}

// Change one of our old MCO 1 recipes so it has the same shape.
export function toRecipeFromLocal(recipe) {
  return {
    ...recipe,
    categories: [recipe.category],
    description: '',
    cookingMethod: [],
    flavor: [],
    occasion: [],
    tags: [],
    image: null,
    imageCredit: '',
  };
}

// Get ALL dishes from the API.
// The API sends the dishes page by page, so we keep asking until there are no more pages.
export async function fetchAllDishes() {
  let page = 1;
  let totalPages = 1;
  const allDishes = [];

  do {
    // Ask the API for one page of dishes.
    const response = await fetch(`${BASE_URL}/dishes?page=${page}&limit=50`);

    // If the server answers with a problem, stop and show an error.
    if (!response.ok) {
      throw new Error('Server error: ' + response.status);
    }

    // Change the answer from text into a JavaScript object.
    const json = await response.json();

    // Add this page of dishes to our big list.
    allDishes.push(...json.data);

    // meta.pages tells us how many pages there are in total.
    totalPages = json.meta ? json.meta.pages : 1;
    page = page + 1;

  } while (page <= totalPages);

  return allDishes;
}

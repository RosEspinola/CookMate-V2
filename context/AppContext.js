// This file is the "global storage" of CookMate (Context API).
// Any screen can get the recipes, favorites, shopping list, and more from here.
// It also saves data in the phone using AsyncStorage.

import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import the recipes from the API and our old local recipes.
import { fetchAllDishes, toRecipe, toRecipeFromLocal } from '../services/dishApi';
import recipeData from '../data/recipeData';

// These are the names (keys) we use to save data in the phone.
const KEYS = {
  favorites: 'cookmate_favorites',
  shopping: 'cookmate_shopping',
  recent: 'cookmate_recent',
  username: 'cookmate_username',
  recipes: 'cookmate_recipes_cache',
};

// Create the context.
const AppContext = createContext();

// This is a shortcut so screens can write useApp() instead of useContext(AppContext).
export function useApp() {
  return useContext(AppContext);
}

// The provider wraps the whole app and shares the data with every screen.
export function AppProvider({ children }) {

  // ---------- STATE ----------

  // All recipes (from the API).
  const [recipes, setRecipes] = useState([]);

  // True while we are waiting for the API.
  const [loading, setLoading] = useState(true);

  // Stores an error message if something goes wrong.
  const [error, setError] = useState(null);

  // Saved data from the phone.
  const [favorites, setFavorites] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [recentIds, setRecentIds] = useState([]);
  const [username, setUsername] = useState('CookMate User');

  // True when we finished reading the saved data from the phone.
  const [ready, setReady] = useState(false);

  // ---------- LOAD RECIPES FROM THE API ----------

  const loadRecipes = async () => {
    setLoading(true);
    setError(null);

    try {
      // Get the dishes from the API and change them to CookMate recipes.
      const dishes = await fetchAllDishes();
      const list = dishes.map(toRecipe);
      setRecipes(list);

      // Save a copy in the phone so the app still works without internet.
      try {
        await AsyncStorage.setItem(KEYS.recipes, JSON.stringify(list));
      } catch (e) {
        // If saving fails we just ignore it.
      }

    } catch (e) {
      // The API failed, so try the saved copy first.
      const saved = await AsyncStorage.getItem(KEYS.recipes);

      if (saved) {
        setRecipes(JSON.parse(saved));
        setError('No internet. Showing your saved recipes.');
      } else {
        // No saved copy, so use our small MCO 1 recipes.
        setRecipes(recipeData.map(toRecipeFromLocal));
        setError('Could not load Filipino dishes. Showing sample recipes.');
      }
    }

    setLoading(false);
  };

  // ---------- LOAD SAVED DATA FROM THE PHONE ----------

  const loadSavedData = async () => {
    try {
      const saved = await AsyncStorage.multiGet([
        KEYS.favorites,
        KEYS.shopping,
        KEYS.recent,
        KEYS.username,
      ]);

      // saved looks like [[key, value], [key, value], ...]
      if (saved[0][1]) setFavorites(JSON.parse(saved[0][1]));
      if (saved[1][1]) setShoppingList(JSON.parse(saved[1][1]));
      if (saved[2][1]) setRecentIds(JSON.parse(saved[2][1]));
      if (saved[3][1]) setUsername(JSON.parse(saved[3][1]));
    } catch (e) {
      // If reading fails, the app just starts empty.
    }

    setReady(true);
  };

  // Runs ONE time when the app starts (empty dependency array).
  useEffect(() => {
    loadSavedData();
    loadRecipes();
  }, []);

  // ---------- AUTO SAVE ----------
  // Each effect runs again only when its own data changes.
  // We wait until "ready" is true so we do not erase the saved data by mistake.

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEYS.favorites, JSON.stringify(favorites));
  }, [favorites, ready]);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEYS.shopping, JSON.stringify(shoppingList));
  }, [shoppingList, ready]);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEYS.recent, JSON.stringify(recentIds));
  }, [recentIds, ready]);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEYS.username, JSON.stringify(username));
  }, [username, ready]);

  // ---------- FAVORITES ----------

  // Check if a recipe is a favorite.
  const isFavorite = (id) => favorites.includes(id);

  // Add the recipe if it is not a favorite yet, remove it if it is.
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // ---------- SHOPPING LIST ----------

  // Create: add one or many ingredients (no repeats).
  const addToShoppingList = (names) => {
    const newItems = [];

    names.forEach((name) => {
      const exists =
        shoppingList.some((item) => item.name.toLowerCase() === name.toLowerCase()) ||
        newItems.some((item) => item.name.toLowerCase() === name.toLowerCase());

      if (!exists) {
        newItems.push({
          id: Date.now().toString() + name,
          name: name,
          done: false,
        });
      }
    });

    setShoppingList([...shoppingList, ...newItems]);
    return newItems.length;
  };

  // Update: check or uncheck an item.
  const toggleShoppingItem = (id) => {
    setShoppingList(
      shoppingList.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  // Delete: remove one item.
  const removeShoppingItem = (id) => {
    setShoppingList(shoppingList.filter((item) => item.id !== id));
  };

  // Delete: remove all checked items.
  const clearDoneItems = () => {
    setShoppingList(shoppingList.filter((item) => !item.done));
  };

  // ---------- RECENTLY VIEWED ----------

  // Put the recipe at the front of the list and keep only the last 8.
  const addRecent = (id) => {
    setRecentIds((old) => [id, ...old.filter((item) => item !== id)].slice(0, 8));
  };

  // ---------- RESET ----------

  const resetAllData = () => {
    setFavorites([]);
    setShoppingList([]);
    setRecentIds([]);
    setUsername('CookMate User');
  };

  // Everything that the screens can use.
  const value = {
    recipes,
    loading,
    error,
    loadRecipes,
    ready,
    favorites,
    isFavorite,
    toggleFavorite,
    shoppingList,
    addToShoppingList,
    toggleShoppingItem,
    removeShoppingItem,
    clearDoneItems,
    recentIds,
    addRecent,
    username,
    setUsername,
    resetAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

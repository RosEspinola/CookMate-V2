import React, { useState, useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

// Import the components
import RecipeItem from '../components/RecipeItem';
import ScreenContainer from '../components/ScreenContainer';
import LoadingView from '../components/LoadingView';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import colors and common styles
import COLORS from '../styles/appColors';
import styles from '../styles/commonStyles';

export default function WhatCanIMakeScreen({ navigation }) {

  // Get the recipes from the context
  const { recipes, loading } = useApp();

  // Stores the ingredients selected by the user
  const [selected, setSelected] = useState([]);

  // Find the 12 ingredients used the most in all recipes.
  // useMemo means: only count again when the recipes change.
  const ingredients = useMemo(() => {
    const counts = {};

    // Count how many times each ingredient appears
    recipes.forEach((recipe) => {
      recipe.ingredients.forEach((item) => {
        counts[item] = (counts[item] || 0) + 1;
      });
    });

    // Sort from most used to least used, then keep the first 12
    return Object.keys(counts)
      .sort((a, b) => counts[b] - counts[a])
      .slice(0, 12);
  }, [recipes]);

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  // Adds or removes an ingredient from the selected list
  const chooseIngredient = (ingredient) => {
    if (selected.includes(ingredient)) {
      setSelected(selected.filter((item) => item !== ingredient));
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  // Show the loading screen while the recipes are not ready
  if (loading) {
    return <LoadingView message="Loading recipes..." />;
  }

  // Find recipes that contain all selected ingredients
  const matches = recipes.filter((recipe) => {
    return selected.every((item) => recipe.ingredients.includes(item));
  });

  return (
    <ScreenContainer>
      <ScrollView>

        <View style={styles.content}>

          {/* Display the page title */}
          <Text style={styles.title}>
            What Can I Make?
          </Text>

          {/* Tell the user what to do */}
          <Text style={styles.subtitle}>
            What ingredients do you have?
          </Text>

          {/* Display all available ingredients */}
          {ingredients.map((ingredient) => (
            <TouchableOpacity
              key={ingredient}
              onPress={() => chooseIngredient(ingredient)}

              // Change the background when selected
              style={{
                backgroundColor: selected.includes(ingredient)
                  ? COLORS.darkRed
                  : COLORS.white,
                padding: 15,
                borderRadius: 10,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: COLORS.lightGray,
              }}
            >
              <Text
                style={{
                  color: selected.includes(ingredient)
                    ? COLORS.white
                    : COLORS.black,
                }}
              >
                {/* Show checked or unchecked box */}
                {selected.includes(ingredient) ? '☑ ' : '☐ '}
                {ingredient}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Display the recipe results title */}
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
              color: COLORS.darkRed,
              marginTop: 20,
              marginBottom: 10,
            }}
          >
            Recipes You Can Make
          </Text>

          {/* Check if the user selected any ingredients */}
          {selected.length === 0 ? (
            <Text>Select ingredients to find recipes.</Text>
          ) : matches.length === 0 ? (
            <Text>No recipes found.</Text>
          ) : (
            matches.map((recipe) => (
              <RecipeItem
                key={recipe.id}
                recipe={recipe}
                openRecipe={openRecipe}
              />
            ))
          )}

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

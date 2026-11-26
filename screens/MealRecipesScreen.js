import React from 'react';
import {
  ScrollView,
  View,
  Text,
} from 'react-native';

// Import the components
import RecipeItem from '../components/RecipeItem';
import LoadingView from '../components/LoadingView';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import the common styles
import styles from '../styles/commonStyles';

// This screen shows the foods for the meal that the user tapped on the Home screen.
// "route.params.categories" is the list of categories sent by the Home screen.
export default function MealRecipesScreen({ navigation, route }) {

  // Get the recipes from the context
  const { recipes, loading } = useApp();

  // Get the categories of the selected meal
  const { categories } = route.params;

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  // Show the loading screen while the recipes are not ready
  if (loading) {
    return <LoadingView message="Loading recipes..." />;
  }

  // Keep only the recipes that belong to one of the meal's categories
  const mealRecipes = recipes.filter((recipe) =>
    recipe.categories.some((category) => categories.includes(category))
  );

  return (
    <ScrollView style={styles.container}>

      <View style={styles.content}>

        {/* Message if there are no recipes for this meal */}
        {mealRecipes.length === 0 && (
          <Text style={styles.subtitle}>
            No recipes for this meal yet.
          </Text>
        )}

        {/* Show all the foods for this meal */}
        {mealRecipes.map((recipe) => (
          <RecipeItem
            key={recipe.id}
            recipe={recipe}
            openRecipe={openRecipe}
          />
        ))}

      </View>
    </ScrollView>
  );
}
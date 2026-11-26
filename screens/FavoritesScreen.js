import React from 'react';
import {
  ScrollView,
  View,
  Text,
} from 'react-native';

// Import the components
import RecipeItem from '../components/RecipeItem';
import ScreenContainer from '../components/ScreenContainer';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import the common styles
import styles from '../styles/commonStyles';

export default function FavoritesScreen({ navigation }) {

  // Get the recipes and the favorite ids from the context
  const { recipes, favorites } = useApp();

  // Keep only the recipes that the user saved as favorites
  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  return (
    <ScreenContainer>
      <ScrollView>

        <View style={styles.content}>

          {/* Display the page title */}
          <Text style={styles.title}>
            ❤️ My Favorites
          </Text>

          {/* Message if there are no favorites yet */}
          {favoriteRecipes.length === 0 && (
            <Text style={styles.subtitle}>
              No favorites yet. Open a recipe and tap "Add to Favorites".
            </Text>
          )}

          {/* Display all favorite recipes */}
          {favoriteRecipes.map((recipe) => (
            <RecipeItem
              key={recipe.id}
              recipe={recipe}
              openRecipe={openRecipe}
            />
          ))}

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

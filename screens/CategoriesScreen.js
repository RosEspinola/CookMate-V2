import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
} from 'react-native';

// Get the list of categories
import categoryData from '../data/categoryData';

// Import the category and recipe components
import CategoryItem from '../components/CategoryItem';
import RecipeItem from '../components/RecipeItem';
import LoadingView from '../components/LoadingView';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import the common styles
import styles from '../styles/commonStyles';

// "route" gives us the data that was sent from the previous screen.
export default function CategoriesScreen({ navigation, route }) {

  // Get the recipes from the context
  const { recipes, loading } = useApp();

  // Stores the category selected by the user
  const [selectedCategory, setSelectedCategory] = useState('');

  // If the Home screen sent a category, select it.
  // This runs again only when the category from the Home screen changes.
  useEffect(() => {
    if (route.params && route.params.category) {
      setSelectedCategory(route.params.category);
    }
  }, [route.params]);

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  // Show the loading screen while the recipes are not ready
  if (loading) {
    return <LoadingView message="Loading recipes..." />;
  }

  // Get recipes that belong to the selected category
  const categoryRecipes = recipes.filter((recipe) =>
    recipe.categories.includes(selectedCategory)
  );

  return (
    // Allows the user to scroll up and down
    <ScrollView style={styles.container}>

      <View style={styles.content}>

        {/* Show all available categories */}
        {categoryData.map((category) => (
          <CategoryItem
            key={category}
            category={category}
            onPress={setSelectedCategory}
          />
        ))}

        {/* Only show recipes if a category is selected */}
        {selectedCategory !== '' && (
          <>

            {/* Show the name of the selected category */}
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                marginTop: 20,
                marginBottom: 10,
              }}
            >
              {selectedCategory}
            </Text>

            {/* Message if the category has no recipes */}
            {categoryRecipes.length === 0 && (
              <Text>No recipes in this category yet.</Text>
            )}

            {/* Show recipes that belong to the selected category */}
            {categoryRecipes.map((recipe) => (
              <RecipeItem
                key={recipe.id}
                recipe={recipe}
                openRecipe={openRecipe}
              />
            ))}

          </>
        )}

      </View>
    </ScrollView>
  );
}

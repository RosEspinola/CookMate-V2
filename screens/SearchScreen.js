import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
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

export default function SearchScreen({ navigation }) {

  // Get the recipes from the context
  const { recipes, loading } = useApp();

  // Stores what the user types in the search box
  const [search, setSearch] = useState('');

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  // Show the loading screen while the recipes are not ready
  if (loading) {
    return <LoadingView message="Loading recipes..." />;
  }

  // Convert the user's search text to lowercase
  const word = search.toLowerCase();

  // Find recipes that match the user's search
  const results = recipes.filter((recipe) => {

    // Convert the recipe name to lowercase
    const name = recipe.name.toLowerCase();

    // Combine all ingredients into one text and make it lowercase
    const ingredients = recipe.ingredients.join(' ').toLowerCase();

    // Combine all tags into one text and make it lowercase
    const tags = recipe.tags.join(' ').toLowerCase();

    // Check if the search matches the name, an ingredient, or a tag
    return (
      name.includes(word) ||
      ingredients.includes(word) ||
      tags.includes(word)
    );
  });

  return (
    <ScreenContainer>
      <ScrollView keyboardShouldPersistTaps="handled">

        <View style={styles.content}>

          {/* Display the Search title */}
          <Text style={styles.title}>
            Search
          </Text>

          {/* Search box */}
          <TextInput
            placeholder="Search recipe or ingredient"
            value={search}
            onChangeText={setSearch}
            style={{
              backgroundColor: COLORS.white,
              padding: 15,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: COLORS.lightGray,
              marginBottom: 20,
            }}
          />

          {/* Message if nothing matches */}
          {results.length === 0 && (
            <Text>No recipes found.</Text>
          )}

          {/* Display the recipes that match the search */}
          {results.map((recipe) => (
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

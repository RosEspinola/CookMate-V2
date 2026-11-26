// Import React to create the component.
import React from 'react';

// Import components used to create the recipe item.
import { TouchableOpacity, View, Text } from 'react-native';

// Import the colors used in the app.
import COLORS from '../styles/appColors';

// Import the common styles used by the app.
import styles from '../styles/commonStyles';

// Import the component that shows the dish photo.
import RecipeImage from './RecipeImage';

// Import the shared data (to know if the recipe is a favorite).
import { useApp } from '../context/AppContext';

// RecipeItem displays one recipe as a clickable card with its photo.
export default function RecipeItem({ recipe, openRecipe }) {

  // Get the favorite checker from the context.
  const { isFavorite } = useApp();

  // Show time and difficulty if the recipe has them (old recipes).
  // If not, show the flavor of the dish (API recipes).
  const extraText = recipe.time
    ? recipe.time + ' • ' + recipe.difficulty
    : recipe.flavor && recipe.flavor.length > 0
      ? recipe.flavor.join(', ')
      : '';

  return (

    // TouchableOpacity makes the recipe card clickable.
    <TouchableOpacity

      // Use the card style from commonStyles and place the photo beside the text.
      style={[styles.card, { flexDirection: 'row', alignItems: 'center' }]}

      // When the card is pressed, send the selected recipe
      // to the openRecipe function.
      onPress={() => openRecipe(recipe)}
    >

      {/* The photo that matches the dish name */}
      <RecipeImage uri={recipe.image} width={80} height={80} />

      {/* The text beside the photo */}
      <View style={{ flex: 1, marginLeft: 12 }}>

        {/* Display the name of the recipe. */}
        <Text
          style={{
            fontSize: 19,
            fontWeight: 'bold',
            color: COLORS.darkRed,
          }}
        >
          {recipe.name}
        </Text>

        {/* Display the category of the recipe. */}
        <Text style={{ color: COLORS.gray, marginTop: 5 }}>
          {recipe.category}
        </Text>

        {/* Display the extra text (time or flavor). */}
        {extraText !== '' && (
          <Text style={{ marginTop: 5 }}>{extraText}</Text>
        )}

      </View>

      {/* Show a heart if this recipe is a favorite */}
      {isFavorite(recipe.id) && (
        <Text style={{ fontSize: 18 }}>❤️</Text>
      )}

    </TouchableOpacity>
  );
}

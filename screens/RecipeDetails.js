import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

// Import the components
import IngredientItem from '../components/IngredientItem';
import RecipeImage from '../components/RecipeImage';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import colors and common styles
import COLORS from '../styles/appColors';
import styles from '../styles/commonStyles';

// "route" has the recipe that was sent by the previous screen.
export default function RecipeDetails({ navigation, route }) {

  // Get the selected recipe
  const { recipe } = route.params;

  // Get the shared functions from the context
  const { isFavorite, toggleFavorite, addToShoppingList, addRecent } = useApp();

  // Stores the ingredients that the user already has
  const [haveIngredients, setHaveIngredients] = useState([]);

  // When this screen opens (or the recipe changes), save it as "recently viewed".
  useEffect(() => {
    addRecent(recipe.id);
  }, [recipe.id]);

  // This function adds or removes an ingredient
  const changeIngredient = (ingredient) => {
    if (haveIngredients.includes(ingredient)) {
      setHaveIngredients(haveIngredients.filter((item) => item !== ingredient));
    } else {
      setHaveIngredients([...haveIngredients, ingredient]);
    }
  };

  // Get the ingredients that the user does not have
  const missingIngredients = recipe.ingredients.filter(
    (ingredient) => !haveIngredients.includes(ingredient)
  );

  // Save the missing ingredients in the shopping list, then open the list
  const addMissingToList = () => {
    addToShoppingList(missingIngredients);
    navigation.navigate('ShoppingList');
  };

  // Check if this recipe is already a favorite
  const favorite = isFavorite(recipe.id);

  return (

    // Allows the user to scroll through the recipe
    <ScrollView style={styles.container}>

      <View style={styles.content}>

        {/* The photo of the dish */}
        <RecipeImage uri={recipe.image} width="100%" height={220} radius={12} />

        {/* Show who made the photo, if the API gives it */}
        {recipe.imageCredit !== '' && (
          <Text style={{ fontSize: 11, color: COLORS.gray, marginTop: 4 }}>
            Photo: {recipe.imageCredit}
          </Text>
        )}

        {/* Display the recipe name */}
        <Text style={[styles.title, { marginTop: 15 }]}>
          {recipe.name}
        </Text>

        {/* Display the recipe category */}
        <Text style={styles.subtitle}>
          {recipe.categories.join(' • ')}
        </Text>

        {/* About the dish (from the API) */}
        {recipe.description !== '' && (
          <Text style={{ fontSize: 16, lineHeight: 24, marginBottom: 15 }}>
            {recipe.description}
          </Text>
        )}

        {/* Extra information. Each line only shows if the recipe has it. */}
        {recipe.cookingMethod.length > 0 && (
          <Text style={{ marginBottom: 5 }}>
            Cooking Method: {recipe.cookingMethod.join(', ')}
          </Text>
        )}
        {recipe.flavor.length > 0 && (
          <Text style={{ marginBottom: 5 }}>
            Flavor: {recipe.flavor.join(', ')}
          </Text>
        )}
        {recipe.occasion.length > 0 && (
          <Text style={{ marginBottom: 5 }}>
            Good For: {recipe.occasion.join(', ')}
          </Text>
        )}
        {recipe.time && (
          <Text style={{ marginBottom: 5 }}>
            Cooking Time: {recipe.time}
          </Text>
        )}
        {recipe.difficulty && (
          <Text style={{ marginBottom: 5 }}>
            Difficulty: {recipe.difficulty}
          </Text>
        )}

        {/* Ingredients section title */}
        <Text
          style={{
            fontSize: 21,
            fontWeight: 'bold',
            color: COLORS.darkRed,
            marginTop: 20,
            marginBottom: 10,
          }}
        >
          Ingredients
        </Text>

        {/* Display all ingredients */}
        {recipe.ingredients.map((ingredient) => (
          <TouchableOpacity
            key={ingredient}
            onPress={() => changeIngredient(ingredient)}
          >
            <Text style={{ fontSize: 16, marginBottom: 8 }}>

              {/* Show check if the user has the ingredient */}
              {haveIngredients.includes(ingredient) ? '✅' : '❌'}{' '}
              {ingredient}

            </Text>
          </TouchableOpacity>
        ))}

        {/* Show the ingredients that are still needed */}
        <Text
          style={{
            fontSize: 21,
            fontWeight: 'bold',
            color: COLORS.darkRed,
            marginTop: 20,
            marginBottom: 10,
          }}
        >
          You Still Need
        </Text>

        {/* Message if the user has everything */}
        {missingIngredients.length === 0 && (
          <Text>You have all the ingredients! 🎉</Text>
        )}

        {/* Display each missing ingredient */}
        {missingIngredients.map((ingredient) => (
          <IngredientItem key={ingredient} ingredient={ingredient} />
        ))}

        {/* Button to save the missing ingredients in the Shopping List */}
        {missingIngredients.length > 0 && (
          <TouchableOpacity style={styles.button} onPress={addMissingToList}>
            <Text style={styles.buttonText}>
              🛒 Add to Shopping List
            </Text>
          </TouchableOpacity>
        )}

        {/* Button to add or remove the recipe from Favorites */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => toggleFavorite(recipe.id)}
        >
          <Text style={styles.buttonText}>
            {favorite ? '💔 Remove from Favorites' : '❤️ Add to Favorites'}
          </Text>
        </TouchableOpacity>

        {/* Instructions only show if the recipe has steps (our MCO 1 recipes) */}
        {recipe.instructions && (
          <>
            <Text
              style={{
                fontSize: 21,
                fontWeight: 'bold',
                color: COLORS.darkRed,
                marginTop: 25,
                marginBottom: 10,
              }}
            >
              Instructions
            </Text>

            {recipe.instructions.map((instruction, index) => (
              <Text
                key={index}
                style={{ fontSize: 16, lineHeight: 25, marginBottom: 8 }}
              >
                {index + 1}. {instruction}
              </Text>
            ))}
          </>
        )}

      </View>
    </ScrollView>
  );
}

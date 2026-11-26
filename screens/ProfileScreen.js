import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

// Import the components
import RecipeItem from '../components/RecipeItem';
import ScreenContainer from '../components/ScreenContainer';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import colors and common styles
import COLORS from '../styles/appColors';
import styles from '../styles/commonStyles';

export default function ProfileScreen({ navigation }) {

  // Get the data and functions from the context
  const {
    recipes,
    favorites,
    shoppingList,
    recentIds,
    username,
    setUsername,
    resetAllData,
  } = useApp();

  // Stores the name the user is typing
  const [nameInput, setNameInput] = useState(username);

  // The saved name loads a little late, so update the input when it arrives.
  useEffect(() => {
    setNameInput(username);
  }, [username]);

  // Open the Recipe Details screen
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  // Save the new name (it is also saved in the phone)
  const saveName = () => {
    if (nameInput.trim() === '') {
      return;
    }
    setUsername(nameInput.trim());
    Alert.alert('Saved', 'Your name was updated.');
  };

  // Ask first, then delete all saved data
  const confirmReset = () => {
    Alert.alert(
      'Reset all data?',
      'This will remove your favorites, shopping list, and recently viewed recipes.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetAllData },
      ]
    );
  };

  // Find the recipes that the user opened recently (newest first, max 5)
  const recentRecipes = recentIds
    .map((id) => recipes.find((recipe) => recipe.id === id))
    .filter((recipe) => recipe !== undefined)
    .slice(0, 5);

  return (
    <ScreenContainer>
      <ScrollView keyboardShouldPersistTaps="handled">

        <View style={styles.content}>

          {/* Display the profile title */}
          <Text style={styles.title}>
            👤 Profile
          </Text>

          {/* Display the username */}
          <Text style={styles.subtitle}>
            {username}
          </Text>

          {/* Change the name */}
          <TextInput
            placeholder="Your name"
            value={nameInput}
            onChangeText={setNameInput}
            style={{
              backgroundColor: COLORS.white,
              padding: 15,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: COLORS.lightGray,
            }}
          />
          <TouchableOpacity style={styles.button} onPress={saveName}>
            <Text style={styles.buttonText}>Save Name</Text>
          </TouchableOpacity>

          {/* Button that opens the Favorites tab */}
          <TouchableOpacity
            style={[styles.card, { marginTop: 20 }]}
            onPress={() => navigation.navigate('Favorites')}
          >
            <Text>❤️ My Favorites ({favorites.length})</Text>
          </TouchableOpacity>

          {/* Button that opens the Shopping List screen */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ShoppingList')}
          >
            <Text>🛒 My Shopping List ({shoppingList.length})</Text>
          </TouchableOpacity>

          {/* Recently viewed recipes */}
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
              color: COLORS.darkRed,
              marginTop: 15,
              marginBottom: 10,
            }}
          >
            🕐 Recently Viewed
          </Text>

          {recentRecipes.length === 0 && (
            <Text style={{ color: COLORS.gray }}>
              No recipes viewed yet.
            </Text>
          )}

          {recentRecipes.map((recipe) => (
            <RecipeItem
              key={recipe.id}
              recipe={recipe}
              openRecipe={openRecipe}
            />
          ))}

          {/* Settings: reset the saved data */}
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
              color: COLORS.darkRed,
              marginTop: 15,
            }}
          >
            ⚙️ Settings
          </Text>
          <TouchableOpacity style={styles.button} onPress={confirmReset}>
            <Text style={styles.buttonText}>Reset All Data</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

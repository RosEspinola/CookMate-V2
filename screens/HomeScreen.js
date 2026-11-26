import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

// Import the component used to display recipes
import RecipeItem from '../components/RecipeItem';
import ScreenContainer from '../components/ScreenContainer';
import ErrorBanner from '../components/ErrorBanner';

// Get the shared data (recipes, loading, error)
import { useApp } from '../context/AppContext';

// Import colors and common styles
import COLORS from '../styles/appColors';
import styles from '../styles/commonStyles';

// The meal buttons. Each one opens the list of foods for that meal.
// "categories" tells which kinds of dishes belong to the meal.
const meals = [
  { label: '🍳 Breakfast', categories: ['Breakfast'] },
  { label: '🍛 Lunch', categories: ['Main Dishes'] },
  { label: '🍽️ Dinner', categories: ['Soups', 'Main Dishes'] },
  { label: '🍰 Dessert', categories: ['Desserts'] },
  { label: '🥤 Drinks', categories: ['Drinks'] },
  { label: '🍪 Snacks', categories: ['Snacks'] },
];

// "navigation" is given to us automatically by React Navigation.
export default function HomeScreen({ navigation }) {

  // Get the data from the context
  const { recipes, loading, error, loadRecipes } = useApp();

  // Open the Recipe Details screen and send the selected recipe
  const openRecipe = (recipe) => {
    navigation.navigate('RecipeDetails', { recipe: recipe });
  };

  return (
    <ScreenContainer>

      {/* Allows the user to scroll up and down */}
      <ScrollView>

        <View style={styles.content}>

          {/* Display the CookMate logo */}
          <Image
            source={require('../assets/cookmate-logo.png')}
            style={{
              width: 90,
              height: 90,
              alignSelf: 'center',
            }}
            resizeMode="contain"
          />

          {/* Display the app name */}
          <Text
            style={{
              fontSize: 30,
              fontWeight: 'bold',
              textAlign: 'center',
              color: COLORS.darkRed,
            }}
          >
            CookMate
          </Text>

          {/* Display the app tagline */}
          <Text
            style={{
              textAlign: 'center',
              color: COLORS.gray,
              marginTop: 5,
              marginBottom: 25,
            }}
          >
            FIND THE RECIPE. CHECK THE INGREDIENTS. START COOKING.
          </Text>

          {/* Show a message if the API had a problem */}
          <ErrorBanner message={error} onRetry={loadRecipes} />

          {/* Display the main question */}
          <Text style={styles.title}>
            What do you want to cook today?
          </Text>

          {/* Button that opens the Search tab */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Search')}
          >
            <Text style={styles.buttonText}>
              🔍 Search recipes or ingredients
            </Text>
          </TouchableOpacity>

          {/* Display the meal category title */}
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
              color: COLORS.darkRed,
              marginTop: 25,
              marginBottom: 10,
            }}
          >
            Choose Your Meal
          </Text>

          {/* Show one button for each meal */}
          {meals.map((meal) => (
            <TouchableOpacity
              key={meal.label}
              style={styles.card}
              onPress={() =>
                navigation.navigate('MealRecipes', {
                  title: meal.label,
                  categories: meal.categories,
                })
              }
            >
              <Text>{meal.label}</Text>
            </TouchableOpacity>
          ))}

          {/* Button to see all the categories */}
          <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
            <Text
              style={{
                color: COLORS.red,
                fontWeight: 'bold',
                marginTop: 5,
              }}
            >
              See all categories →
            </Text>
          </TouchableOpacity>

          {/* Display the popular recipes title */}
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
              color: COLORS.darkRed,
              marginTop: 20,
              marginBottom: 10,
            }}
          >
            Popular Filipino Dishes
          </Text>

          {/* Show a spinner while loading, otherwise show the first 3 recipes */}
          {loading ? (
            <ActivityIndicator size="large" color={COLORS.red} />
          ) : (
            recipes.slice(0, 3).map((recipe) => (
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
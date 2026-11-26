import React from 'react';
import { Text, Image, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Navigation tools
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import the shared data (Context)
import { AppProvider, useApp } from './context/AppContext';

// Import the screens
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import MealRecipesScreen from './screens/MealRecipesScreen';
import WhatCanIMakeScreen from './screens/WhatCanIMakeScreen';
import RecipeDetails from './screens/RecipeDetails';
import FavoritesScreen from './screens/FavoritesScreen';
import ShoppingListScreen from './screens/ShoppingListScreen';
import ProfileScreen from './screens/ProfileScreen';

// Import the colors
import COLORS from './styles/appColors';

// Create the two navigators.
// Tab = the bottom menu. Stack = screens that open on top of each other.
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Make the background of every screen the cream color.
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.cream,
  },
};

// A small helper that shows an emoji as the icon of a tab.
const tabIcon = (emoji) => () => (
  <Text style={{ fontSize: 18 }}>{emoji}</Text>
);

// This is the bottom menu (5 tabs).
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        // We use our own titles inside each screen, so hide the top header.
        headerShown: false,

        // Colors of the tabs.
        tabBarActiveTintColor: COLORS.red,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.lightGray,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: tabIcon('🏠') }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ tabBarIcon: tabIcon('🔍') }}
      />
      <Tab.Screen
        name="WhatCanIMake"
        component={WhatCanIMakeScreen}
        options={{ title: 'Make', tabBarIcon: tabIcon('🍳') }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ tabBarIcon: tabIcon('❤️') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: tabIcon('👤') }}
      />
    </Tab.Navigator>
  );
}

// This decides what to show: a loading screen or the real app.
function RootNavigator() {

  // "ready" becomes true after the saved data is read from the phone.
  const { ready } = useApp();

  // While waiting, show the logo.
  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: COLORS.cream,
        }}
      >
        <Image
          source={require('./assets/cookmate-logo.png')}
          style={{ width: 120, height: 120 }}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: COLORS.darkRed,
          headerStyle: { backgroundColor: COLORS.cream },
        }}
      >
        {/* The tabs are the first screen. Hide the stack header here. */}
        <Stack.Screen
          name="Tabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* These screens open on top of the tabs with a Back button. */}
        <Stack.Screen
          name="RecipeDetails"
          component={RecipeDetails}
          options={({ route }) => ({ title: route.params.recipe.name })}
        />
        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
          options={{ title: 'Categories' }}
        />
        <Stack.Screen
          name="MealRecipes"
          component={MealRecipesScreen}
          options={({ route }) => ({ title: route.params.title })}
        />
        <Stack.Screen
          name="ShoppingList"
          component={ShoppingListScreen}
          options={{ title: 'Shopping List' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    // SafeAreaProvider is needed by the navigators.
    <SafeAreaProvider>

      {/* AppProvider shares the data with every screen. */}
      <AppProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </AppProvider>

    </SafeAreaProvider>
  );
}
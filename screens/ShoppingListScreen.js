import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

// Get the shared data
import { useApp } from '../context/AppContext';

// Import colors and common styles
import COLORS from '../styles/appColors';
import styles from '../styles/commonStyles';

export default function ShoppingListScreen() {

  // Get the shopping list and its functions from the context
  const {
    shoppingList,
    addToShoppingList,
    toggleShoppingItem,
    removeShoppingItem,
    clearDoneItems,
  } = useApp();

  // Stores the item currently typed by the user
  const [item, setItem] = useState('');

  // Function for adding a new item (Create)
  const addItem = () => {

    // Do nothing if the input is empty
    if (item.trim() === '') {
      return;
    }

    // Add the item and clear the input box
    addToShoppingList([item.trim()]);
    setItem('');
  };

  return (

    // Allows the shopping list to scroll
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

      <View style={styles.content}>

        {/* Input box for adding an ingredient */}
        <TextInput
          placeholder="Add ingredient"
          value={item}
          onChangeText={setItem}
          style={{
            backgroundColor: COLORS.white,
            padding: 15,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: COLORS.lightGray,
          }}
        />

        {/* Button for adding the item */}
        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>
            Add Item
          </Text>
        </TouchableOpacity>

        {/* Message if the list is empty */}
        {shoppingList.length === 0 && (
          <Text style={{ marginTop: 20, color: COLORS.gray }}>
            Your shopping list is empty.
          </Text>
        )}

        {/* Display all items in the shopping list */}
        {shoppingList.map((entry) => (
          <View
            key={entry.id}
            style={[
              styles.card,
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 12,
                marginBottom: 0,
              },
            ]}
          >

            {/* Tap the name to check or uncheck it (Update) */}
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => toggleShoppingItem(entry.id)}
            >
              <Text
                style={{
                  textDecorationLine: entry.done ? 'line-through' : 'none',
                  color: entry.done ? COLORS.gray : COLORS.black,
                }}
              >
                {entry.done ? '☑ ' : '☐ '}
                {entry.name}
              </Text>
            </TouchableOpacity>

            {/* Delete button (Delete) */}
            <TouchableOpacity onPress={() => removeShoppingItem(entry.id)}>
              <Text style={{ color: COLORS.red, fontWeight: 'bold' }}>
                ✕
              </Text>
            </TouchableOpacity>

          </View>
        ))}

        {/* Remove all checked items */}
        {shoppingList.some((entry) => entry.done) && (
          <TouchableOpacity style={styles.button} onPress={clearDoneItems}>
            <Text style={styles.buttonText}>
              Clear Checked Items
            </Text>
          </TouchableOpacity>
        )}

      </View>
    </ScrollView>
  );
}

// Import React and the components for the message box.
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// Import the colors used in the app.
import COLORS from '../styles/appColors';

// ErrorBanner shows an error message and a Try Again button.
// If there is no message, it shows nothing.
export default function ErrorBanner({ message, onRetry }) {

  // No error means nothing to show.
  if (!message) {
    return null;
  }

  return (
    <View
      style={{
        backgroundColor: '#FDECEA',
        borderWidth: 1,
        borderColor: COLORS.red,
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
      }}
    >
      {/* The error message */}
      <Text style={{ color: COLORS.darkRed }}>
        {message}
      </Text>

      {/* Button to try loading the data again */}
      <TouchableOpacity onPress={onRetry}>
        <Text
          style={{
            color: COLORS.red,
            fontWeight: 'bold',
            marginTop: 8,
          }}
        >
          Try Again
        </Text>
      </TouchableOpacity>
    </View>
  );
}

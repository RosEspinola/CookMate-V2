// Import React and the components for the loading screen.
import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

// Import the colors used in the app.
import COLORS from '../styles/appColors';

// LoadingView shows a spinner while we wait for data.
export default function LoadingView({ message = 'Loading...' }) {
  return (
    <View
      style={{
        // Take the full screen and center everything.
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.cream,
      }}
    >
      {/* The spinning circle */}
      <ActivityIndicator size="large" color={COLORS.red} />

      {/* The message under the spinner */}
      <Text style={{ marginTop: 12, color: COLORS.gray }}>
        {message}
      </Text>
    </View>
  );
}

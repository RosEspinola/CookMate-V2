// Import React.
import React from 'react';

// SafeAreaView keeps the content away from the phone's notch and status bar.
import { SafeAreaView } from 'react-native-safe-area-context';

// Import the common styles.
import styles from '../styles/commonStyles';

// ScreenContainer is the outside box of every tab screen.
// edges={['top']} means: only protect the top (the tab bar already protects the bottom).
export default function ScreenContainer({ children }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {children}
    </SafeAreaView>
  );
}

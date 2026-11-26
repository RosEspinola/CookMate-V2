// Import React and useState.
import React, { useState } from 'react';

// Import the Image component.
import { Image } from 'react-native';

// RecipeImage shows the photo of a dish.
// If there is no photo (or it cannot load), it shows the CookMate logo instead.
export default function RecipeImage({ uri, width, height, radius = 10 }) {

  // Becomes true when the photo failed to load.
  const [failed, setFailed] = useState(false);

  // Use the photo if it exists and did not fail. Otherwise use the logo.
  const source =
    uri && !failed
      ? { uri: uri }
      : require('../assets/cookmate-logo.png');

  return (
    <Image
      source={source}

      // If the photo cannot load, switch to the logo.
      onError={() => setFailed(true)}

      style={{
        width: width,
        height: height,
        borderRadius: radius,
        backgroundColor: '#EEE',
      }}

      // cover fills the box, contain keeps the whole logo visible.
      resizeMode={uri && !failed ? 'cover' : 'contain'}
    />
  );
}

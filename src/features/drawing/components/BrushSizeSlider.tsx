
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  LayoutChangeEvent,
  GestureResponderEvent,
} from 'react-native';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export default function BrushSizeSlider({
  value,
  onChange,
  min = 1,
  max = 40,
}: Props) {
  const [sliderWidth, setSliderWidth] = useState(0);

  // Calculate slider width
  const handleLayout = (event: LayoutChangeEvent) => {
    setSliderWidth(event.nativeEvent.layout.width);
  };

  // Convert finger position into brush size
  const updateValue = (event: GestureResponderEvent) => {
    if (sliderWidth === 0) {
      return;
    }

    const x = Math.max(
      0,
      Math.min(event.nativeEvent.locationX, sliderWidth),
    );

    const percentage = x / sliderWidth;

    const newValue = Math.round(
      min + percentage * (max - min),
    );

    onChange(newValue);
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Brush Size</Text>
        <Text style={styles.value}>{value} px</Text>
      </View>

      <View
        style={styles.slider}
        onLayout={handleLayout}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={updateValue}
        onResponderMove={updateValue}
      >
        <View style={styles.track} />

        <View
          style={[
            styles.activeTrack,
            { width: `${percentage}%` },
          ]}
        />

        <View
          style={[
            styles.thumb,
            { left: `${percentage}%` },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#171717',
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2878D0',
  },

  slider: {
    height: 32,
    justifyContent: 'center',
  },

  track: {
    height: 5,
    borderRadius: 10,
    backgroundColor: '#DADADA',
  },

  activeTrack: {
    position: 'absolute',
    left: 0,
    height: 5,
    borderRadius: 10,
    backgroundColor: '#2878D0',
  },

  thumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2878D0',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    elevation: 3,
    marginLeft: -10,
  },
});

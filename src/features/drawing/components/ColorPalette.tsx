
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

type Props = {
  selectedColor: string;
  onSelectColor: (color: string) => void;
};

const COLORS = [
  '#171717',
  '#E53935',
  '#2878D0',
  '#22A06B',
  '#F5BD42',
  '#9C50C7',
  '#FF7A00',
  '#EC4899',
  '#795548',
  '#FFFFFF',
];

export default function ColorPalette({
  selectedColor,
  onSelectColor,
}: Props) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Choose Color
      </Text>

      <View style={styles.colorRow}>

        {COLORS.map((color) => {

          const isSelected = selectedColor === color;

          return (
            <Pressable
              key={color}
              onPress={() => onSelectColor(color)}
              style={[
                styles.colorButton,
                { backgroundColor: color },
                isSelected && styles.selectedColor,
              ]}
            >
              {isSelected && (
                <View style={styles.selectedIndicator} />
              )}
            </Pressable>
          );
        })}

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },

  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#171717',
    marginBottom: 14,
  },

  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },

  colorButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedColor: {
    borderWidth: 3,
    borderColor: '#2878D0',
  },

  selectedIndicator: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },

});

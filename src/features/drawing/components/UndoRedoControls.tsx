
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

type Props = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

export default function UndoRedoControls({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onUndo}
        disabled={!canUndo}
        style={[
          styles.button,
          !canUndo && styles.disabledButton,
        ]}
      >
        <Text style={styles.buttonText}>
          ↶ Undo
        </Text>
      </Pressable>

      <Pressable
        onPress={onRedo}
        disabled={!canRedo}
        style={[
          styles.button,
          !canRedo && styles.disabledButton,
        ]}
      >
        <Text style={styles.buttonText}>
          ↷ Redo
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#FFFFFF',
  },

  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2878D0',
  },

  disabledButton: {
    backgroundColor: '#BDBDBD',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

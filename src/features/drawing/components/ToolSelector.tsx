
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { DrawingTool } from '../types/drawing.types';

type Props = {
  selectedTool: DrawingTool;
  onSelectTool: (tool: DrawingTool) => void;
};

const TOOLS: {
  id: DrawingTool;
  label: string;
}[] = [
  { id: 'pen', label: 'Pen' },
  { id: 'pencil', label: 'Pencil' },
  { id: 'brush', label: 'Brush' },
  { id: 'marker', label: 'Marker' },
  { id: 'eraser', label: 'Eraser' },
];

export default function ToolSelector({
  selectedTool,
  onSelectTool,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Drawing Tools</Text>

      <View style={styles.toolRow}>
        {TOOLS.map((tool) => {
          const isSelected = selectedTool === tool.id;

          return (
            <Pressable
              key={tool.id}
              onPress={() => onSelectTool(tool.id)}
              style={[
                styles.toolButton,
                isSelected && styles.selectedTool,
              ]}
            >
              <Text
                style={[
                  styles.toolLabel,
                  isSelected && styles.selectedLabel,
                ]}
              >
                {tool.label}
              </Text>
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

  heading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#171717',
    marginBottom: 12,
  },

  toolRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  toolButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F1F1F1',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  selectedTool: {
    backgroundColor: '#2878D0',
    borderColor: '#2878D0',
  },

  toolLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
  },

  selectedLabel: {
    color: '#FFFFFF',
  },
});

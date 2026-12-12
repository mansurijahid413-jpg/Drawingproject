
import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';

import {
  Canvas,
  Path,
} from '@shopify/react-native-skia';

import UndoRedoControls from './UndoRedoControls';

import type {
  Point,
  Stroke,
  DrawingTool,
} from '../types/drawing.types';

type Props = {
  brushSize: number;
  brushColor: string;
  selectedTool: DrawingTool;
};

export default function DrawingCanvas({
  brushSize,
  brushColor,
  selectedTool,
}: Props) {

  // All strokes currently visible on the canvas
  const [strokes, setStrokes] = useState<Stroke[]>([]);

  // Strokes removed using Undo
  const [redoStrokes, setRedoStrokes] = useState<Stroke[]>([]);

  // Points of the stroke currently being drawn
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);

  // Settings captured when a stroke starts
  const [currentStrokeSize, setCurrentStrokeSize] = useState(5);
  const [currentStrokeColor, setCurrentStrokeColor] =
    useState('#171717');

  const [currentStrokeTool, setCurrentStrokeTool] =
    useState<DrawingTool>('pen');


  // Convert points into a smooth path
  const createPath = (points: Point[]) => {

    if (points.length === 0) {
      return '';
    }

    const firstPoint = points[0];

    let path = `M ${firstPoint.x} ${firstPoint.y}`;

    if (points.length === 1) {
      path += ` L ${firstPoint.x + 0.1} ${firstPoint.y + 0.1}`;
      return path;
    }

    if (points.length === 2) {
      const lastPoint = points[1];

      path += ` L ${lastPoint.x} ${lastPoint.y}`;

      return path;
    }

    for (let i = 1; i < points.length - 1; i++) {

      const currentPoint = points[i];
      const nextPoint = points[i + 1];

      const middleX =
        (currentPoint.x + nextPoint.x) / 2;

      const middleY =
        (currentPoint.y + nextPoint.y) / 2;

      path += ` Q ${currentPoint.x} ${currentPoint.y} ${middleX} ${middleY}`;
    }

    const lastPoint = points[points.length - 1];

    path += ` L ${lastPoint.x} ${lastPoint.y}`;

    return path;
  };


  // Capture the starting touch position
  const handleTouchStart = (event: GestureResponderEvent) => {

    const point: Point = {
      x: event.nativeEvent.locationX,
      y: event.nativeEvent.locationY,
    };

    setCurrentStrokeSize(brushSize);
    setCurrentStrokeColor(brushColor);
    setCurrentStrokeTool(selectedTool);

    setCurrentPoints([point]);
  };


  // Capture finger movement
  const handleTouchMove = (event: GestureResponderEvent) => {

    const point: Point = {
      x: event.nativeEvent.locationX,
      y: event.nativeEvent.locationY,
    };

    setCurrentPoints((previousPoints) => [
      ...previousPoints,
      point,
    ]);
  };


  // Save the completed stroke
  const handleTouchEnd = () => {

    if (currentPoints.length === 0) {
      return;
    }

    const newStroke: Stroke = {
      id: `${Date.now()}-${Math.random()}`,
      color: currentStrokeColor,
      size: currentStrokeSize,
      tool: currentStrokeTool,
      points: currentPoints,
    };

    setStrokes((previousStrokes) => [
      ...previousStrokes,
      newStroke,
    ]);

    // A new drawing action clears the redo history
    setRedoStrokes([]);

    setCurrentPoints([]);
  };


  // Undo the most recent stroke
  const handleUndo = () => {

    setStrokes((previousStrokes) => {

      if (previousStrokes.length === 0) {
        return previousStrokes;
      }

      const lastStroke =
        previousStrokes[previousStrokes.length - 1];

      setRedoStrokes((previousRedoStrokes) => [
        ...previousRedoStrokes,
        lastStroke,
      ]);

      return previousStrokes.slice(0, -1);
    });
  };


  // Restore the most recently undone stroke
  const handleRedo = () => {

    setRedoStrokes((previousRedoStrokes) => {

      if (previousRedoStrokes.length === 0) {
        return previousRedoStrokes;
      }

      const lastStroke =
        previousRedoStrokes[previousRedoStrokes.length - 1];

      setStrokes((previousStrokes) => [
        ...previousStrokes,
        lastStroke,
      ]);

      return previousRedoStrokes.slice(0, -1);
    });
  };


  // Get drawing properties for each tool
  const getToolProperties = (
    tool: DrawingTool,
    size: number,
  ) => {

    switch (tool) {

      case 'pen':
        return {
          strokeWidth: size,
          opacity: 1,
          blendMode: 'srcOver' as const,
        };

      case 'pencil':
        return {
          strokeWidth: size * 0.7,
          opacity: 0.55,
          blendMode: 'srcOver' as const,
        };

      case 'brush':
        return {
          strokeWidth: size * 1.8,
          opacity: 0.8,
          blendMode: 'srcOver' as const,
        };

      case 'marker':
        return {
          strokeWidth: size * 2.5,
          opacity: 0.35,
          blendMode: 'srcOver' as const,
        };

      case 'eraser':
        return {
          strokeWidth: size * 2.5,
          opacity: 1,
          blendMode: 'clear' as const,
        };

      default:
        return {
          strokeWidth: size,
          opacity: 1,
          blendMode: 'srcOver' as const,
        };
    }
  };


  return (
    <View style={styles.container}>

      {/* Drawing canvas */}

      <View
        style={styles.drawingArea}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={handleTouchStart}
        onResponderMove={handleTouchMove}
        onResponderRelease={handleTouchEnd}
        onResponderTerminate={handleTouchEnd}
      >

        <Canvas style={styles.canvas}>

          {/* Previously completed strokes */}

          {strokes.map((stroke) => {

            const properties = getToolProperties(
              stroke.tool,
              stroke.size,
            );

            return (
              <Path
                key={stroke.id}
                path={createPath(stroke.points)}
                color={stroke.color}
                style="stroke"
                strokeWidth={properties.strokeWidth}
                strokeCap="round"
                strokeJoin="round"
                opacity={properties.opacity}
                blendMode={properties.blendMode}
              />
            );
          })}


          {/* Currently active stroke */}

          {currentPoints.length > 0 && (() => {

            const properties = getToolProperties(
              currentStrokeTool,
              currentStrokeSize,
            );

            return (
              <Path
                path={createPath(currentPoints)}
                color={currentStrokeColor}
                style="stroke"
                strokeWidth={properties.strokeWidth}
                strokeCap="round"
                strokeJoin="round"
                opacity={properties.opacity}
                blendMode={properties.blendMode}
              />
            );
          })()}

        </Canvas>

      </View>


      {/* Undo and Redo controls */}

      <UndoRedoControls
        canUndo={strokes.length > 0}
        canRedo={redoStrokes.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
      />

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  drawingArea: {
    flex: 1,
    overflow: 'hidden',
  },

  canvas: {
    flex: 1,
  },

});

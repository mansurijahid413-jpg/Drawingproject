
export type DrawingTool =
  | 'pen'
  | 'pencil'
  | 'brush'
  | 'marker'
  | 'eraser';

export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  id: string;
  color: string;
  size: number;
  tool: DrawingTool;
  points: Point[];
}

// An image used as the fixed canvas background
export interface BackgroundImage {
  uri: string;
  sourceWidth: number;
  sourceHeight: number;
}

// An independent image that can be moved and transformed
export interface ImageLayer {
  id: string;
  uri: string;

  // Original image dimensions
  sourceWidth: number;
  sourceHeight: number;

  // Image position on the canvas
  x: number;
  y: number;

  // Display dimensions
  width: number;
  height: number;

  // Rotation in degrees
  rotation: number;
}

// Complete editable drawing document
export interface DrawingDocument {
  backgroundImage: BackgroundImage | null;
  imageLayers: ImageLayer[];
  strokes: Stroke[];
}

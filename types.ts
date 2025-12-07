export interface HeadshotStyle {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
  icon: string;
  color: string;
}

export interface GenerationResult {
  originalImage: string; // Base64
  generatedImage: string; // Base64
  style: HeadshotStyle;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  SELECT_STYLE = 'SELECT_STYLE',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

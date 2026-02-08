export enum AppView {
  LANDING = 'LANDING',
  UPLOAD = 'UPLOAD',
  STYLE_SELECTION = 'STYLE_SELECTION',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  DASHBOARD = 'DASHBOARD'
}

export enum EditStyle {
  SIMPLE = 'SIMPLE',
  ADVANCED = 'ADVANCED'
}

export interface VideoFile {
  id: string;
  file: File;
  previewUrl: string;
}

export interface ProcessedVideo {
  id: string;
  originalName: string;
  style: EditStyle;
  processedUrl: string;
  date: Date;
}
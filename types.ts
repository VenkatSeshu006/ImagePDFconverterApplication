
export interface ConvertedImage {
  url: string;
  name: string;
}

export enum AppState {
  IDLE,
  PROCESSING,
  DONE,
  ERROR,
}

export interface ArtPiece {
  id: string;
  name: string;
  dataUrl: string;
  width: number;
  height: number;
}

export interface GalleryConfig {
  pieces: ArtPiece[];
  roomColor: string;
  ambientIntensity: number;
}

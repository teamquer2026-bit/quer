export type MediaType = 'video' | 'pdf';

export interface DriveFrameProps {
  fileId: string;
  type: MediaType;
  title: string;
  description?: string;
}

export interface HeaderProps {
  title: string;
  subtitle?: string;
}

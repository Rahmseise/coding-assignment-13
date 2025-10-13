export interface ImgProps {
  /** Image source */
  src: string;
  /** Alt text for accessibility */
  alt?: string;
  /** Custom width */
  width?: string;
  /** Custom height */
  height?: string;
  /** Whether the image is disabled */
  disabled?: boolean;
  /** Optional click handler */
  onClick?: () => void;
}

export interface HeroImageProps {
  /** The main image source */
  src: string;
  /** Alternative text for accessibility */
  alt?: string;
  /** Optional heading text overlay */
  heading?: string;
  /** Optional subheading text overlay */
  subheading?: string;
  /** Custom height of the hero section */
  height?: string;
  /** Whether the hero image is disabled */
  disabled?: boolean;
}

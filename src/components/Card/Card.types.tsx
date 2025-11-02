export interface CardProps {
  /** Card title */
  title?: string;
  /** Card description/content */
  content?: string;
  /** Image source URL */
  imageSrc?: string;
  /** Image alt text */
  imageAlt?: string;
  /** Background color */
  backgroundColor?: string;
  /** Is disabled? */
  disabled?: boolean;
  /** Card width */
  width?: string;
  /** Show shadow? */
  shadow?: boolean;
  /** Card footer content */
  footer?: React.ReactNode;
  /** Children elements */
  children?: React.ReactNode;
}

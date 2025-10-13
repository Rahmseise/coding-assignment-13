export interface TextProps {
  /** Content of the text */
  children: React.ReactNode;
  /** Font size */
  size?: 'small' | 'medium' | 'large';
  /** Whether the text is disabled */
  disabled?: boolean;
}

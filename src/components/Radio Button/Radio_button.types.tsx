export interface RadioButtonProps {
  /** The name of the radio group */
  name: string;
  /** The value of the radio button */
  value: string;
  /** Label displayed next to the radio button */
  label: string;
  /** Whether the radio button is checked */
  checked?: boolean;
  /** Whether the radio button is disabled */
  disabled?: boolean;
  /** Change handler */
  onChange?: (value: string) => void;
}

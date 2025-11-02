export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  /** Dropdown options */
  options: DropdownOption[];
  /** Default selected value */
  defaultValue?: string;
  /** Background color */
  backgroundColor?: string;
  /** Is disabled? */
  disabled?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** On change handler */
  onChange?: (value: string) => void;
}

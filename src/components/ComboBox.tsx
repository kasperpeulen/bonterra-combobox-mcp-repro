import type { ReactNode } from 'react';
import type { AriaComboBoxProps } from '@react-types/combobox';
import type { CollectionChildren } from '@react-types/shared';
import {
  Button,
  ComboBox as AriaComboBox,
  FieldError,
  Input,
  Label,
  ListBox,
  Popover,
  Text,
} from 'react-aria-components';
import type { AirportOption } from './airports';
import './combobox.css';

export interface ComboBoxProps
  extends Omit<AriaComboBoxProps<AirportOption>, 'children'> {
  /** Visible field label rendered above the airport search input. */
  label: string;
  /** Supporting text that explains what kind of airport the user should pick. */
  description?: string;
  /** Validation copy shown below the field when the current value is invalid. */
  errorMessage?: ReactNode;
  /** Placeholder text rendered inside the airport input. */
  placeholder?: string;
  /** Airport rows, either static children or a render function for dynamic collections. */
  children?: CollectionChildren<AirportOption>;
}

/**
 * ComboBox helps users search and select airports from a long list of options.
 *
 * It supports both plain-text rows and richer rows that include airport codes,
 * cities, or operational hints.
 *
 * @summary searchable airport picker built on React Aria
 */
export const ComboBox = ({
  label,
  description,
  errorMessage,
  placeholder,
  children,
  ...props
}: ComboBoxProps) => {
  return (
    <AriaComboBox {...props} className="comboBox">
      <Label className="comboBoxLabel">{label}</Label>
      <div className="comboBoxField">
        <Input className="comboBoxInput" placeholder={placeholder} />
        <Button className="comboBoxButton" aria-label={`Toggle ${label}`}>
          ▼
        </Button>
      </div>
      {description ? (
        <Text slot="description" className="comboBoxDescription">
          {description}
        </Text>
      ) : null}
      {errorMessage ? <FieldError className="comboBoxError">{errorMessage}</FieldError> : null}
      <Popover className="comboBoxPopover">
        <ListBox className="comboBoxListBox">{children}</ListBox>
      </Popover>
    </AriaComboBox>
  );
};

import { ListBoxItem, type ListBoxItemProps as AriaListBoxItemProps } from 'react-aria-components';
import type { AirportOption } from './airports';
import './combobox.css';

export interface ComboBoxItemProps extends AriaListBoxItemProps<AirportOption> {
    textValue: string
}

/**
 * ComboBoxItem renders a selectable option inside ComboBox.
 *
 * When the child content is not plain text, provide `textValue` so type-ahead
 * filtering can still match the visible label.
 *
 * @summary option row for ComboBox; provide textValue when rendering rich content
 */
export const ComboBoxItem = (props: ComboBoxItemProps) => {
  return <ListBoxItem {...props} className="comboBoxItem" />;
};

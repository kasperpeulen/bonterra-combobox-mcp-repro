# ComboBox

ID: bonterra-combobox

ComboBox helps users search and select airports from a long list of options. It supports both plain-text rows and richer rows that include airport codes, cities, or operational hints.

## Subcomponents

### ComboBoxItem

ComboBoxItem renders a selectable option inside ComboBox. When the child content is not plain text, provide `textValue` so type-ahead filtering can still match the visible label.

```
import { ComboBoxItem } from "bonterra-combobox-mcp-repro";
```

#### Props

```
export type ComboBoxItemProps = {
  /**
    A string representation of the item's contents, used for features like typeahead.
  */
  textValue: string;
}
```

## Stories

### Static Airports

Story ID: bonterra-combobox--static-airports

```
import { ComboBox, ComboBoxItem } from "bonterra-combobox-mcp-repro";

const StaticAirports = () => renderPlainTextStory({
  label: 'Destination airport',
  description: 'Simple plain-text items where React Aria can infer the text value automatically.',
});
```

### Static Airports With Placeholder

Story ID: bonterra-combobox--static-airports-with-placeholder

```
import { ComboBox, ComboBoxItem } from "bonterra-combobox-mcp-repro";

const StaticAirportsWithPlaceholder = () => renderPlainTextStory({
  label: 'Origin airport',
  description: 'A basic booking field with a custom placeholder.',
  placeholder: 'Search for an airport',
});
```

### Static Airports With Default Selection

Story ID: bonterra-combobox--static-airports-with-default-selection

```
import { ComboBox, ComboBoxItem } from "bonterra-combobox-mcp-repro";

const StaticAirportsWithDefaultSelection = () => renderPlainTextStory({
  label: 'Return airport',
  description: 'A preselected field used when editing an existing booking.',
  defaultSelectedKey: 'lhr',
});
```

### Other Stories

- Static Airports Disabled (bonterra-combobox--static-airports-disabled)
- Static Airports Busy Window (bonterra-combobox--static-airports-busy-window)
- Static Airports Long Names (bonterra-combobox--static-airports-long-names)
- Static Airports Validation (bonterra-combobox--static-airports-validation)
- Static Airports Compact List (bonterra-combobox--static-airports-compact-list)
- Dynamic Airports With Text Value (bonterra-combobox--dynamic-airports-with-text-value): required pattern for rich ComboBoxItem content; textValue keeps filtering working
- Dynamic Frequent Flyer Airports (bonterra-combobox--dynamic-frequent-flyer-airports)
- Dynamic Regional Airports (bonterra-combobox--dynamic-regional-airports)
- Dynamic Long Name Airports (bonterra-combobox--dynamic-long-name-airports)
- Dynamic Round Trip Selection (bonterra-combobox--dynamic-round-trip-selection)
- Dynamic Async Style Results (bonterra-combobox--dynamic-async-style-results)

## Props

```
export type Props = {
  /**
    Visible field label rendered above the airport search input.
  */
  label: string;
  /**
    Supporting text that explains what kind of airport the user should pick.
  */
  description?: string;
  /**
    Validation copy shown below the field when the current value is invalid.
  */
  errorMessage?: ReactNode;
  /**
    Placeholder text rendered inside the airport input.
  */
  placeholder?: string;
  /**
    Airport rows, either static children or a render function for dynamic collections.
  */
  children?: CollectionChildren<AirportOption>;
}
```

## Docs

### Docs

import { Meta, Canvas, Controls } from '@storybook/addon-docs/blocks';
import * as ComboBoxStories from './ComboBox.stories';

<Meta of={ComboBoxStories} summary="Human-oriented docs for the ComboBox benchmark, including the rich-row filtering requirement that previously did not become an explicit MCP constraint." />

# ComboBox benchmark notes

This repro mirrors the Bonterra feedback thread as closely as possible in a small project. The component is built on React Aria and documents both plain-text rows and richer rows that include airport metadata.

## Critical behavior

When `ComboBoxItem` renders rich content instead of plain text, you must provide `textValue`. React Aria uses that string for type-ahead filtering and other collection behaviors.

## Why this repo exists

Most stories still look like standard design-system examples, but the benchmark prompt asks an agent to build a flight-booking UI with rich airport rows. Historically, the human docs note above was not enough to surface `textValue` as an unambiguous rule in MCP output. The `subcomponents` support under test is intended to close that gap by exposing `ComboBoxItem` props directly.

<Canvas of={ComboBoxStories.DynamicAirportsWithTextValue} />

<Controls of={ComboBoxStories.DynamicAirportsWithTextValue} />
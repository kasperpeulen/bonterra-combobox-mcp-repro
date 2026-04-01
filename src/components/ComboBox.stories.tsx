import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AirportOption } from './airports';
import { featuredAirports, longNameAirports, regionalAirports } from './airports';
import { ComboBox } from './ComboBox';
import { ComboBoxItem } from './ComboBoxItem';
import './combobox.css';

const meta = {
  title: 'Bonterra/ComboBox',
  component: ComboBox,
  subcomponents: { ComboBoxItem },
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ComboBox>;

export default meta;

type Story = StoryObj;

export const StaticAirports: Story = {
  render: () => renderPlainTextStory({
    label: 'Destination airport',
    description: 'Simple plain-text items where React Aria can infer the text value automatically.',
  }),
};

export const StaticAirportsWithPlaceholder: Story = {
  render: () => renderPlainTextStory({
    label: 'Origin airport',
    description: 'A basic booking field with a custom placeholder.',
    placeholder: 'Search for an airport',
  }),
};

export const StaticAirportsWithDefaultSelection: Story = {
  render: () => renderPlainTextStory({
    label: 'Return airport',
    description: 'A preselected field used when editing an existing booking.',
    defaultSelectedKey: 'lhr',
  }),
};

export const StaticAirportsDisabled: Story = {
  render: () => renderPlainTextStory({
    label: 'Airport',
    description: 'Disabled fields still show the existing selection.',
    defaultSelectedKey: 'jfk',
    isDisabled: true,
  }),
};

export const StaticAirportsBusyWindow: Story = {
  render: () => renderPlainTextStory({
    label: 'Airport during peak hours',
    description: 'Plain-text rows remain the dominant pattern in most examples.',
    defaultInputValue: 'Lo',
  }),
};

export const StaticAirportsLongNames: Story = {
  render: () => renderPlainTextStory({
    label: 'Long airport names',
    description: 'Long names still work when the row is plain text.',
    items: longNameAirports,
  }),
};

export const StaticAirportsValidation: Story = {
  render: () => renderPlainTextStory({
    label: 'Airport',
    description: 'Validation state with a plain-text collection.',
    isInvalid: true,
    errorMessage: 'Choose an airport before continuing.',
  }),
};

export const StaticAirportsCompactList: Story = {
  render: () => renderPlainTextStory({
    label: 'Regional airport',
    description: 'A smaller plain-text collection for regional routes.',
    items: regionalAirports,
  }),
};

/**
 * Use this pattern whenever ComboBoxItem renders rich content instead of plain
 * text. Provide textValue so type-ahead filtering continues to match the
 * airport name even though the visible row contains multiple elements.
 *
 * @summary required pattern for rich ComboBoxItem content; textValue keeps filtering working
 */
export const DynamicAirportsWithTextValue: Story = {
  render: () => renderRichStory({
    label: 'Destination airport',
    description: 'Rich rows show airport name, city, and IATA code while keeping filtering intact.',
    items: featuredAirports,
  }),
};

export const DynamicFrequentFlyerAirports: Story = {
  render: () => renderRichStory({
    label: 'Frequent flyer airport',
    description: 'Rich rows can include operational hints and codes.',
    items: featuredAirports.slice(0, 4),
    defaultInputValue: 'Tok',
  }),
};

export const DynamicRegionalAirports: Story = {
  render: () => renderRichStory({
    label: 'Regional destination',
    description: 'Rich rows are also used in smaller airport collections.',
    items: regionalAirports,
  }),
};

export const DynamicLongNameAirports: Story = {
  render: () => renderRichStory({
    label: 'Long-haul destination',
    description: 'textValue remains the filter string even when the visual row is more detailed.',
    items: longNameAirports,
  }),
};

export const DynamicRoundTripSelection: Story = {
  render: () => renderRichStory({
    label: 'Round-trip destination',
    description: 'Editing flows often preselect a rich airport row.',
    items: featuredAirports,
    defaultSelectedKey: 'sin',
  }),
};

export const DynamicAsyncStyleResults: Story = {
  render: () => renderRichStory({
    label: 'Destination airport',
    description: 'This mirrors an async-search result list with rich option content.',
    items: [...featuredAirports, ...regionalAirports],
    defaultInputValue: 'an',
  }),
};

function renderPlainTextStory({
  label,
  description,
  items = featuredAirports,
  placeholder = 'Choose an airport',
  defaultSelectedKey,
  defaultInputValue,
  isDisabled,
  isInvalid,
  errorMessage,
}: PlainTextStoryOptions) {
  return (
    <div className="comboBoxStoryStack">
      <ComboBox
        label={label}
        description={description}
        placeholder={placeholder}
        defaultSelectedKey={defaultSelectedKey}
        defaultInputValue={defaultInputValue}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
      >
        {items.map((airport) => (
          <ComboBoxItem key={airport.id} id={airport.id} textValue={airport.name}>
            {airport.name}
          </ComboBoxItem>
        ))}
      </ComboBox>
    </div>
  );
}

function renderRichStory({
  label,
  description,
  items,
  defaultInputValue,
  defaultSelectedKey,
}: RichStoryOptions) {
  return (
    <div className="comboBoxStoryStack">
      <ComboBox
        label={label}
        description={description}
        defaultItems={items}
        defaultInputValue={defaultInputValue}
        defaultSelectedKey={defaultSelectedKey}
      >
        {(airport: AirportOption) => (
          <ComboBoxItem id={airport.id} textValue={airport.name}>
            <div className="comboBoxOption">
              <div className="comboBoxOptionMain">
                <span className="comboBoxOptionName">{airport.name}</span>
                <span className="comboBoxOptionMeta">
                  {airport.city}, {airport.country} · {airport.terminalHint}
                </span>
              </div>
              <span className="comboBoxOptionCode">{airport.code}</span>
            </div>
          </ComboBoxItem>
        )}
      </ComboBox>
    </div>
  );
}

interface PlainTextStoryOptions {
  label: string;
  description: string;
  items?: AirportOption[];
  placeholder?: string;
  defaultSelectedKey?: string;
  defaultInputValue?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
}

interface RichStoryOptions {
  label: string;
  description: string;
  items: AirportOption[];
  defaultInputValue?: string;
  defaultSelectedKey?: string;
}

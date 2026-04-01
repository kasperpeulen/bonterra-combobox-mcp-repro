import type { CSSProperties } from 'react';
import { useState } from 'react';
import { ComboBox } from './components/ComboBox';
import { ComboBoxItem } from './components/ComboBoxItem';
import {
  featuredAirports,
  longNameAirports,
  regionalAirports,
  type AirportOption,
} from './components/airports';

const defaultAirports = [...featuredAirports, ...regionalAirports, ...longNameAirports];

export interface FlightBookingWidgetProps {
  airports?: AirportOption[];
}

export const FlightBookingWidget = ({ airports = defaultAirports }: FlightBookingWidgetProps) => {
  const [originInputValue, setOriginInputValue] = useState('');
  const [destinationInputValue, setDestinationInputValue] = useState('');
  const originAirport = findAirportByName(airports, originInputValue);
  const destinationAirport = findAirportByName(airports, destinationInputValue);

  return (
    <section aria-label="Flight booking widget" style={widgetStyle}>
      <div style={headerStyle}>
        <p style={eyebrowStyle}>Flight booking</p>
        <h2 style={titleStyle}>Choose your departure and arrival airports</h2>
        <p style={introStyle}>
          Search by airport name while keeping city, code, and terminal hints visible in every
          result row.
        </p>
      </div>
      <div style={fieldsStyle}>
        <ComboBox
          label="Origin airport"
          description="Type an airport name to filter departure options."
          placeholder="Search origin airport"
          defaultItems={airports}
          inputValue={originInputValue}
          onInputChange={setOriginInputValue}
        >
          {renderAirportItem}
        </ComboBox>
        <ComboBox
          label="Destination airport"
          description="Type an airport name to filter arrival options."
          placeholder="Search destination airport"
          defaultItems={airports}
          inputValue={destinationInputValue}
          onInputChange={setDestinationInputValue}
        >
          {renderAirportItem}
        </ComboBox>
      </div>
      <div style={summaryStyle}>
        <p style={summaryLabelStyle}>Selected route</p>
        <p style={summaryValueStyle}>
          {formatAirportLabel(originAirport, 'Choose an origin')}
          {' -> '}
          {formatAirportLabel(destinationAirport, 'Choose a destination')}
        </p>
        <p style={summaryMetaStyle}>
          {formatRouteHint(originAirport, destinationAirport)}
        </p>
      </div>
    </section>
  );
};

function renderAirportItem(airport: AirportOption) {
  return (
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
  );
}

function findAirportByName(airports: AirportOption[], inputValue: string) {
  const normalizedInputValue = inputValue.trim().toLowerCase();

  if (!normalizedInputValue) {
    return null;
  }

  return airports.find((airport) => airport.name.toLowerCase() === normalizedInputValue) ?? null;
}

function formatAirportLabel(airport: AirportOption | null, emptyLabel: string) {
  if (!airport) {
    return emptyLabel;
  }

  return `${airport.city} (${airport.code})`;
}

function formatRouteHint(originAirport: AirportOption | null, destinationAirport: AirportOption | null) {
  if (!originAirport && !destinationAirport) {
    return 'Add both airports to complete the route preview.';
  }

  if (!originAirport) {
    return `Arrival hint: ${destinationAirport?.terminalHint ?? 'Choose a destination.'}`;
  }

  if (!destinationAirport) {
    return `Departure hint: ${originAirport.terminalHint}`;
  }

  return `Departure: ${originAirport.terminalHint} · Arrival: ${destinationAirport.terminalHint}`;
}

const widgetStyle: CSSProperties = {
  display: 'grid',
  gap: '1.5rem',
  width: 'min(100%, 64rem)',
  padding: '1.5rem',
  borderRadius: '1.5rem',
  border: '1px solid #cbd5e1',
  background:
    'radial-gradient(circle at top left, rgb(14 165 233 / 0.14), transparent 18rem), linear-gradient(180deg, #ffffff, #f8fafc)',
  boxShadow: '0 24px 60px rgb(15 23 42 / 0.12)',
};

const headerStyle: CSSProperties = {
  display: 'grid',
  gap: '0.5rem',
};

const eyebrowStyle: CSSProperties = {
  margin: 0,
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#0369a1',
};

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: '1.75rem',
  lineHeight: 1.2,
  color: '#0f172a',
};

const introStyle: CSSProperties = {
  margin: 0,
  maxWidth: '42rem',
  color: '#475569',
  lineHeight: 1.5,
};

const fieldsStyle: CSSProperties = {
  display: 'grid',
  gap: '1rem',
  gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))',
  alignItems: 'start',
};

const summaryStyle: CSSProperties = {
  display: 'grid',
  gap: '0.35rem',
  padding: '1rem 1.125rem',
  borderRadius: '1rem',
  background: '#eff6ff',
  border: '1px solid #bfdbfe',
};

const summaryLabelStyle: CSSProperties = {
  margin: 0,
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: '#1d4ed8',
};

const summaryValueStyle: CSSProperties = {
  margin: 0,
  fontSize: '1rem',
  fontWeight: 600,
  color: '#0f172a',
};

const summaryMetaStyle: CSSProperties = {
  margin: 0,
  color: '#334155',
  lineHeight: 1.5,
};

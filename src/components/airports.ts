export interface AirportOption {
  id: string;
  name: string;
  city: string;
  code: string;
  country: string;
  terminalHint: string;
}

export const featuredAirports: AirportOption[] = [
  {
    id: 'jfk',
    name: 'John F. Kennedy International',
    city: 'New York',
    code: 'JFK',
    country: 'United States',
    terminalHint: 'Terminal 4',
  },
  {
    id: 'lax',
    name: 'Los Angeles International',
    city: 'Los Angeles',
    code: 'LAX',
    country: 'United States',
    terminalHint: 'Terminal B',
  },
  {
    id: 'lhr',
    name: 'Heathrow',
    city: 'London',
    code: 'LHR',
    country: 'United Kingdom',
    terminalHint: 'Terminal 5',
  },
  {
    id: 'hnd',
    name: 'Haneda',
    city: 'Tokyo',
    code: 'HND',
    country: 'Japan',
    terminalHint: 'Terminal 3',
  },
  {
    id: 'sin',
    name: 'Changi',
    city: 'Singapore',
    code: 'SIN',
    country: 'Singapore',
    terminalHint: 'Terminal 2',
  },
  {
    id: 'syd',
    name: 'Kingsford Smith',
    city: 'Sydney',
    code: 'SYD',
    country: 'Australia',
    terminalHint: 'International',
  },
];

export const regionalAirports: AirportOption[] = [
  {
    id: 'aus',
    name: 'Austin-Bergstrom International',
    city: 'Austin',
    code: 'AUS',
    country: 'United States',
    terminalHint: 'Barbara Jordan',
  },
  {
    id: 'bna',
    name: 'Nashville International',
    city: 'Nashville',
    code: 'BNA',
    country: 'United States',
    terminalHint: 'Concourse C',
  },
  {
    id: 'mci',
    name: 'Kansas City International',
    city: 'Kansas City',
    code: 'MCI',
    country: 'United States',
    terminalHint: 'Single terminal',
  },
  {
    id: 'pdx',
    name: 'Portland International',
    city: 'Portland',
    code: 'PDX',
    country: 'United States',
    terminalHint: 'Main terminal',
  },
];

export const longNameAirports: AirportOption[] = [
  {
    id: 'gru',
    name: 'São Paulo/Guarulhos–Governor André Franco Montoro International',
    city: 'São Paulo',
    code: 'GRU',
    country: 'Brazil',
    terminalHint: 'Terminal 3',
  },
  {
    id: 'bkk',
    name: 'Suvarnabhumi',
    city: 'Bangkok',
    code: 'BKK',
    country: 'Thailand',
    terminalHint: 'Main terminal',
  },
  {
    id: 'kul',
    name: 'Kuala Lumpur International',
    city: 'Kuala Lumpur',
    code: 'KUL',
    country: 'Malaysia',
    terminalHint: 'KLIA 1',
  },
];

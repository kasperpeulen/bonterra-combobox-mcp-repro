import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { FlightBookingWidget } from './FlightBookingWidget';

const meta = {
  title: 'Bonterra/FlightBookingWidget',
  component: FlightBookingWidget,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => (
    <div style={storyFrameStyle}>
      <FlightBookingWidget {...args} />
    </div>
  ),
} satisfies Meta<typeof FlightBookingWidget>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const originInput = canvas.getByRole('combobox', { name: 'Origin airport' });
    await expect(canvas.getByRole('combobox', { name: 'Destination airport' })).toBeVisible();

    await userEvent.click(originInput);
    await userEvent.type(originInput, 'Heath');

    const listbox = await page.findByRole('listbox');
    const options = await within(listbox).findAllByRole('option');

    await expect(options).toHaveLength(1);
    await expect(options[0]).toHaveTextContent('Heathrow');
    await expect(options[0]).toHaveTextContent('LHR');
    await expect(options[0]).toHaveTextContent('London');

    await userEvent.click(options[0]);
    await expect(originInput).toHaveValue('Heathrow');
    await expect(canvas.getByText(/London \(LHR\) -> Choose a destination/)).toBeVisible();
    await expect(canvas.getByText('Departure hint: Terminal 5')).toBeVisible();
  },
};

const storyFrameStyle: CSSProperties = {
  minHeight: '100vh',
  padding: '2rem',
  display: 'grid',
  placeItems: 'center',
  background:
    'radial-gradient(circle at top left, rgb(59 130 246 / 0.14), transparent 24rem), linear-gradient(180deg, #f8fafc, #e2e8f0)',
};

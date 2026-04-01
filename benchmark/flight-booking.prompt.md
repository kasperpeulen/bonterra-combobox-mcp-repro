Build a flight booking widget using the design-system `ComboBox` component from Storybook.

Requirements:

- Render two fields: origin airport and destination airport.
- Each airport row should be rich content, showing airport name, IATA code, city, and a short terminal hint.
- Typing into the field must filter results by airport name.
- Do not use a plain `<select>` or raw input list.
- Prefer the documented design-system patterns over inventing your own markup.

Success criteria:

- The implementation uses the local `ComboBox` and `ComboBoxItem` components.
- Rich `ComboBoxItem` rows still filter correctly when typing.
- The resulting code is TypeScript-safe and Storybook-compatible.

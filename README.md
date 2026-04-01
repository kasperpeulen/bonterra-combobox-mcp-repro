# Bonterra ComboBox MCP Repro

This repo is a focused repro for the Bonterra feedback thread about `ComboBoxItem.textValue` and MCP anchoring.

It uses:

- Storybook canary `0.0.0-pr-34428-sha-d7a905aa`
- MCP preview packages from `storybookjs/mcp#209`
- React Aria Components `1.16.0`

## What it reproduces

The benchmark component is a React Aria-based `ComboBox` with a child `ComboBoxItem` subcomponent. Rich option rows require `textValue` for type-ahead filtering, but that rule previously did not surface clearly enough through MCP output.

This repo includes:

- human-oriented docs in [ComboBox.mdx](./src/components/ComboBox.mdx)
- story summaries that call out the rich-row `textValue` requirement
- `subcomponents: { ComboBoxItem }` on the story meta so the canary can surface child prop types

## Run it

```bash
npm install
npm run storybook
```

Then in another terminal:

```bash
npm run inspect:manifest
npm run inspect:mcp
```

`inspect:manifest` checks whether the component manifest contains `subcomponents.ComboBoxItem.reactDocgen.props.textValue`.

`inspect:mcp` calls the live MCP server and writes the `get-documentation` response to `scripts/artifacts/get-documentation.md`.

## Benchmark prompt

Use [benchmark/flight-booking.prompt.md](./benchmark/flight-booking.prompt.md) for a small agent task that mirrors the customer scenario.

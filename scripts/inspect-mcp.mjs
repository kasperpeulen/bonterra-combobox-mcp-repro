import { mkdir, writeFile } from 'node:fs/promises';

const storybookUrl = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';
const manifestUrl = `${storybookUrl}/manifests/components.json`;

const manifestResponse = await fetch(manifestUrl);
if (!manifestResponse.ok) {
  throw new Error(`Failed to fetch ${manifestUrl}: ${manifestResponse.status} ${manifestResponse.statusText}`);
}

const manifest = await manifestResponse.json();
const componentEntry = Object.values(manifest.components).find((entry) => entry.name === 'ComboBox');

if (!componentEntry) {
  throw new Error('Could not find a ComboBox entry in the components manifest.');
}

await mcpRequest('initialize', {
  protocolVersion: '2025-06-18',
  capabilities: {},
  clientInfo: {
    name: 'bonterra-combobox-mcp-repro',
    version: '0.1.0',
  },
});

const docsResponse = await mcpRequest('tools/call', {
  name: 'get-documentation',
  arguments: {
    id: componentEntry.id,
  },
});

const markdown = docsResponse.result?.content?.find((entry) => entry.type === 'text')?.text ?? '';
await mkdir(new URL('./artifacts/', import.meta.url), { recursive: true });
await writeFile(new URL('./artifacts/get-documentation.md', import.meta.url), markdown);

console.log(
  JSON.stringify(
    {
      componentId: componentEntry.id,
      hasSubcomponentsSection: markdown.includes('## Subcomponents'),
      mentionsComboBoxItem: markdown.includes('ComboBoxItem'),
      mentionsTextValue: markdown.includes('textValue'),
      preview: markdown.slice(0, 500),
    },
    null,
    2
  )
);

async function mcpRequest(method, params) {
  const response = await fetch(`${storybookUrl}/mcp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params,
    }),
  });

  if (!response.ok) {
    throw new Error(`MCP ${method} failed: ${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  const dataLine = text
    .split('\n')
    .find((line) => line.startsWith('data: '));

  if (!dataLine) {
    throw new Error(`Unexpected MCP response for ${method}: ${text}`);
  }

  return JSON.parse(dataLine.slice(6));
}

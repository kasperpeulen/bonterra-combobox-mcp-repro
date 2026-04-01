import { writeFile, mkdir } from 'node:fs/promises';

const storybookUrl = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';
const manifestUrl = `${storybookUrl}/manifests/components.json`;
const response = await fetch(manifestUrl);

if (!response.ok) {
  throw new Error(`Failed to fetch ${manifestUrl}: ${response.status} ${response.statusText}`);
}

const manifest = await response.json();
const componentEntry = Object.values(manifest.components).find((entry) => entry.name === 'ComboBox');

if (!componentEntry) {
  throw new Error('Could not find a ComboBox entry in the components manifest.');
}

const comboBoxItem = componentEntry.subcomponents?.ComboBoxItem;
const textValueProp = comboBoxItem?.reactDocgen?.props?.textValue;
const summary = {
  componentId: componentEntry.id,
  hasSubcomponents: Boolean(componentEntry.subcomponents),
  subcomponentNames: Object.keys(componentEntry.subcomponents ?? {}),
  hasComboBoxItem: Boolean(comboBoxItem),
  hasTextValueProp: Boolean(textValueProp),
  textValueDescription: textValueProp?.description ?? null,
};

await mkdir(new URL('./artifacts/', import.meta.url), { recursive: true });
await writeFile(
  new URL('./artifacts/components-manifest.json', import.meta.url),
  JSON.stringify(componentEntry, null, 2)
);

console.log(JSON.stringify(summary, null, 2));

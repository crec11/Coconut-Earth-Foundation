import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const root = 'src';
const files = globSync(`${root}/**/*.{css,tsx}`, { exclude: (name) => name === 'node_modules' });
const tokens = readFileSync(`${root}/styles/tokens.css`, 'utf8');
const others = files
  .filter((file) => !/styles\/tokens\.css$|\/tests\//.test(file))
  .map((file) => ({ file, text: readFileSync(file, 'utf8') }));

describe('design tokens', () => {
  it('finds the stylesheets and components to check', () => {
    expect(others.length).toBeGreaterThan(30);
  });

  it('are the only place colours and fonts are defined', () => {
    const offenders = others.filter(({ text }) =>
      /#[0-9a-f]{3,8}\b(?=[;,\s)'"])|\brgba?\(|\bhsla?\(|font-family:(?!\s*var\()/i.test(text),
    );
    expect(offenders.map(({ file }) => file)).toEqual([]);
  });

  it('define every custom property the stylesheets use', () => {
    const css = [tokens, ...others.map(({ text }) => text)].join('\n');
    const defined = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((match) => match[1]));
    const used = [...css.matchAll(/var\((--[a-z0-9-]+)/g)].map((match) => match[1]);
    expect([...new Set(used)].filter((name) => !defined.has(name))).toEqual([]);
  });

  it('let paragraphs fill their container', () => {
    const base = others.find(({ file }) => file.endsWith('base.css'))?.text ?? '';
    expect(base).toMatch(/\np \{/);
    expect(base).not.toMatch(/\np \{[^}]*max-width/);
  });
});

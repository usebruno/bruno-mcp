import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from '@jest/globals';

const root = process.cwd();
const readJson = (file: string) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

describe('Claude Code plugin manifest', () => {
  const pkg = readJson('package.json');
  const plugin = readJson('plugins/bruno/.claude-plugin/plugin.json');
  const mcp = readJson('plugins/bruno/.mcp.json');

  it('has the same version as package.json', () => {
    expect(plugin.version).toBe(pkg.version);
  });

  it('pins the MCP server to the package version', () => {
    expect(mcp.mcpServers.bruno.args).toContain(`${pkg.name}@${pkg.version}`);
  });
});

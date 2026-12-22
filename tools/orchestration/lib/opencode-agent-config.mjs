import fs from 'node:fs';
import path from 'node:path';
import {agentConfig, DEEPSEEK} from './commands.mjs';
import {ensurePrivateDir, writeJsonAtomic} from './util.mjs';

/**
 * Build the private OpenCode config for a harness agent.
 *
 * Keep the user's real HOME/XDG data and credentials. Disable MCP servers only
 * for this process because a failing MCP startup modal blocks the composer.
 * Never copy headers, environment, or other secret-bearing server fields.
 */
export function buildOpencodeAgentConfig({env = process.env, fsImpl = fs, effort = 'high'} = {}) {
  const home = env.HOME || '';
  const configHome = env.XDG_CONFIG_HOME || path.join(home, '.config');
  const configDir =
    env.OPENCODE_CONFIG_DIR || env.ORCA_OPENCODE_CONFIG_DIR || path.join(configHome, 'opencode');
  const configPaths = env.OPENCODE_CONFIG
    ? [env.OPENCODE_CONFIG]
    : ['opencode.json', 'opencode.jsonc'].map(name => path.join(configDir, name));
  const servers = Object.assign(
    {},
    ...configPaths.map(file => readConfig(file, fsImpl)?.mcp?.servers ?? {}),
  );

  const disabledServers = {};
  for (const [name, server] of Object.entries(servers)) {
    if (!server || typeof server !== 'object') continue;
    if (server.type === 'remote' && typeof server.url === 'string') {
      disabledServers[name] = {type: 'remote', url: server.url, disabled: true};
    } else if (server.type === 'local' && Array.isArray(server.command)) {
      disabledServers[name] = {type: 'local', command: server.command, disabled: true};
    }
  }

  return {
    ...agentConfig(effort),
    ...(Object.keys(disabledServers).length > 0 ? {mcp: {servers: disabledServers}} : {}),
  };
}

export function writeOpencodeModelState({stateHome, effort}) {
  const dir = path.join(stateHome, 'opencode');
  ensurePrivateDir(dir);
  const file = path.join(dir, 'model.json');
  writeJsonAtomic(
    file,
    {
      recent: [{providerID: DEEPSEEK.providerID, modelID: DEEPSEEK.model}],
      favorite: [],
      variant: {[`${DEEPSEEK.providerID}/${DEEPSEEK.model}`]: effort},
    },
    0o600,
  );
  return file;
}

function readConfig(file, fsImpl) {
  try {
    return JSON.parse(fsImpl.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

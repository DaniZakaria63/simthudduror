import assert from 'node:assert/strict';
import test from 'node:test';
import {inspectMainagyReady, inspectOpenCodeReady} from '../lib/runner.mjs';

function screen(lines, status = 'running') {
  return {
    ok: true,
    unwrapped: {
      terminal: {
        status,
        tail: lines,
      },
    },
  };
}

test('ready OpenCode composer passes the readiness gate', () => {
  const result = inspectOpenCodeReady(
    screen([
      '  Ask anything… "Fix a TODO in the codebase"',
      '  Build · DeepSeek V4.1 Flash 1214 OpenCode Go · high',
      '  shift+tab agents  ctrl+p commands',
    ]),
  );
  assert.equal(result.ok, true);
});

test('a non-high variant blocks dispatch before the prompt is sent', () => {
  const result = inspectOpenCodeReady(
    screen([
      '  Ask anything… "Fix a TODO in the codebase"',
      '  Build · DeepSeek V4.1 Flash 1214 OpenCode Go · max',
      '  shift+tab agents  ctrl+p commands',
    ]),
  );
  assert.equal(result.ok, false);
  assert.match(result.reason, /high variant/);
});

test('a different model blocks dispatch before the prompt is sent', () => {
  const result = inspectOpenCodeReady(
    screen([
      '  Ask anything… "Fix a TODO in the codebase"',
      '  Build · Qwen3.8 Max OpenCode Go · high',
      '  shift+tab agents  ctrl+p commands',
    ]),
  );
  assert.equal(result.ok, false);
  assert.match(result.reason, /DeepSeek V4\.1 Flash/);
});

test('an auth integration prompt blocks dispatch', () => {
  const result = inspectOpenCodeReady(
    screen([
      '  Connect an integration to send prompts',
      '  Build · DeepSeek V4.1 Flash 1214 OpenCode Go · high',
    ]),
  );
  assert.equal(result.ok, false);
  assert.match(result.reason, /not authenticated/);
});

test('an MCP startup modal blocks dispatch', () => {
  const result = inspectOpenCodeReady(
    screen([
      '  MCP server failed: supabase  › Open MCP servers',
      '  Build · DeepSeek V4.1 Flash 1214 OpenCode Go · high',
      '  Ask anything…',
    ]),
  );
  assert.equal(result.ok, false);
  assert.match(result.reason, /MCP startup modal/);
});

test('an empty, exited, or incomplete screen blocks dispatch', () => {
  assert.equal(inspectOpenCodeReady(screen([], 'running')).ok, false);
  assert.equal(inspectOpenCodeReady(screen(['Build · high'], 'exited')).ok, false);
  assert.equal(inspectOpenCodeReady(screen(['random'])).ok, false);
  assert.equal(inspectOpenCodeReady(null).ok, false);
});

test('the gate accepts the requested low variant and rejects another DeepSeek build', () => {
  const lines = build => [
    '  Ask anything…',
    `  Build · DeepSeek V4.1 Flash ${build} OpenCode Go · low`,
    '  ctrl+p commands',
  ];
  assert.equal(inspectOpenCodeReady(screen(lines('1214')), 'low').ok, true);
  assert.match(inspectOpenCodeReady(screen(lines('1017')), 'low').reason, /DeepSeek V4\.1 Flash 1214/);
});

test('the mainagy gate requires Neon and stops at trust or sign-in prompts', () => {
  const footer = '  auto · Gemini Neon · xhigh';
  assert.equal(inspectMainagyReady(screen(['>', footer])).ok, true);
  assert.match(inspectMainagyReady(screen(['Do you trust the contents of this project?', footer])).reason, /trust/);
  assert.match(inspectMainagyReady(screen(['You are currently not signed in.', footer])).reason, /signed in/);
  assert.match(inspectMainagyReady(screen(['>', '  auto · Gemini Helium · high'])).reason, /Gemini Neon/);
  assert.equal(inspectMainagyReady(screen(['>', '  auto · Gemini Neon · low']), null).ok, true);
  assert.equal(inspectMainagyReady(null).ok, false);
});

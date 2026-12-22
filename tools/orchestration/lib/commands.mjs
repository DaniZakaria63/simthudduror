import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomId, shellQuotePosix} from './util.mjs';
import {harnessBinDir, homeDir} from './paths.mjs';

export const DEEPSEEK = Object.freeze({
  providerID: 'opencode-go',
  model: 'deepseek-v4.1-flash',
  label: 'DeepSeek V4.1 Flash 1214',
});

export const PRINCIPAL = Object.freeze({
  orcaAgent: 'opencode2',
  providerID: DEEPSEEK.providerID,
  model: DEEPSEEK.model,
  variant: 'high',
});

export const IMPLEMENTATION = Object.freeze({
  orcaAgent: 'opencode2',
  providerID: DEEPSEEK.providerID,
  model: DEEPSEEK.model,
  defaultEffort: 'high',
  efforts: Object.freeze(['low', 'high']),
});

export const RESEARCH = Object.freeze({
  instance: 'mainagy',
  model: 'gemini-4-neon-xhigh',
  label: 'Gemini Neon · xhigh',
});

export function buildSessionId() {
  return `ses_orcah${randomId()}`.replaceAll('-', '');
}

export function expectedModel(variant = PRINCIPAL.variant) {
  return {providerID: DEEPSEEK.providerID, id: DEEPSEEK.model, variant};
}

export function agentConfig(variant = PRINCIPAL.variant) {
  return {
    default_agent: 'build',
    agents: {
      build: {
        model: {providerID: DEEPSEEK.providerID, model: DEEPSEEK.model, variant},
      },
    },
  };
}

/**
 * Resolve the Orca CLI once, following the orchestration skill's rules.
 * Selection is final: a missing or broken selected executable must stop the
 * command rather than falling through to a different Orca build.
 */
export function resolveOrcaExecutable({env = process.env, explicit = null} = {}) {
  if (explicit) return {path: explicit, source: 'explicit'};
  if (env.ORCA_CLI_COMMAND) return {path: env.ORCA_CLI_COMMAND, source: 'ORCA_CLI_COMMAND'};
  if (env.ORCA_DEV_REPO_ROOT) return {path: 'orca-dev', source: 'ORCA_DEV_REPO_ROOT'};
  if (process.platform === 'linux' && !env.ORCA_TERMINAL_HANDLE) {
    return {path: 'orca-ide', source: 'linux-outside-orca'};
  }
  return {path: 'orca', source: 'orca'};
}

export function resolveMainagyLauncher(env = process.env) {
  return env.ORCA_HARNESS_MAINAGY || path.join(homeDir(env), '.local', 'opt', 'mainagy', 'launch');
}

export function resolveWrapper(name, {env = process.env, explicit = null, sourceRoot = null} = {}) {
  if (explicit) return explicit;
  const installed = path.join(harnessBinDir(env), name);
  if (fs.existsSync(installed)) return installed;
  if (sourceRoot) {
    const tracked = path.join(sourceRoot, 'bin', name);
    if (fs.existsSync(tracked)) return tracked;
  }
  const sibling = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'bin', name);
  return path.resolve(sibling);
}

/**
 * Identify the calling agent from explicit session markers, not from generic
 * model-selection settings. In particular, ORCA_OPENCODE_AGENT is a host-wide
 * default and is not proof that the caller is an OpenCode process.
 */
export function callerIdentity(env = process.env) {
  const explicit = String(env.AI_AGENT || '').toLowerCase();
  if (explicit === 'codex') return {kind: 'codex', source: 'AI_AGENT'};
  if (explicit === 'opencode' || explicit === 'opencode2') {
    return {kind: 'opencode', source: 'AI_AGENT'};
  }
  if (explicit === 'antigravity' || explicit === 'agy') {
    return {kind: 'antigravity', source: 'AI_AGENT'};
  }
  if (env.CODEX_THREAD_ID) return {kind: 'codex', source: 'CODEX_THREAD_ID'};
  if (env.CODEX_SESSION_ID) return {kind: 'codex', source: 'CODEX_SESSION_ID'};
  if (env.CODEX_ROLLOUT_ID) return {kind: 'codex', source: 'CODEX_ROLLOUT_ID'};
  if (env.OPENCODE_SESSION_ID) {
    return {kind: 'opencode', source: 'OPENCODE_SESSION_ID'};
  }
  if (env.OPENCODE === '1' || env.OPENCODE === 'true') {
    return {kind: 'opencode', source: 'OPENCODE'};
  }
  if (env.AGY_SESSION_ID || env.AGY_CONVERSATION_ID || env.ANTIGRAVITY_SESSION_ID) {
    return {kind: 'antigravity', source: 'AGY_SESSION_ID'};
  }
  return {kind: 'unknown', source: null};
}

export function agentEnvironment(env = process.env) {
  const identity = callerIdentity(env);
  return {
    kind: identity.kind,
    source: identity.source,
    codex: identity.kind === 'codex',
    opencode: identity.kind === 'opencode',
    antigravity: identity.kind === 'antigravity',
  };
}

/**
 * Prevent automatic recursion or launching a copy of the calling worker.
 * The OpenCode principal may dispatch implementation and Antigravity research;
 * an implementation worker may not dispatch another implementation, and mainagy research may not dispatch a copy of itself.
 */
export function assertLaunchGuard(role, env = process.env) {
  const agents = agentEnvironment(env);
  const harnessRole = String(env.ORCA_HARNESS_ACTIVE_ROLE || '').toLowerCase();

  if (role === 'principal' && agents.kind !== 'unknown') {
    throw new Error(
      'Refusing to start a principal from an existing agent session. Run `orca-team principal` from a plain shell (not inside OpenCode, Codex, or Antigravity) so the current session is not duplicated.',
    );
  }
  if (role === 'implementation' && harnessRole === 'implementation') {
    throw new Error(
      'Refusing to start an implementation worker from an implementation session; this would launch a copy of the current worker. The OpenCode principal must dispatch implementation.',
    );
  }
  if (role === 'research' && (agents.antigravity || harnessRole === 'research')) {
    throw new Error(
      'Refusing to start a research worker from an Antigravity research session; this would launch a copy of the current worker. The OpenCode principal must dispatch research.',
    );
  }
}

export function normalizeEffort(value = IMPLEMENTATION.defaultEffort) {
  const effort = String(value ?? IMPLEMENTATION.defaultEffort).toLowerCase();
  if (!IMPLEMENTATION.efforts.includes(effort)) {
    throw new Error(
      `Unsupported implementation effort "${value}". Use one of: ${IMPLEMENTATION.efforts.join(', ')}.`,
    );
  }
  return effort;
}

export function roleActivationPrompt(role) {
  const shared = '~/.config/orca-harness/AGENTS.md';
  if (role === 'principal') {
    return [
      'You are the OpenCode principal for the opt-in Orca team harness in this workspace.',
      `Read ${shared} and ~/.config/orca-harness/roles/opencode.md before proceeding.`,
      'You are the main model and own systems analysis, architecture, delegation, review, and final acceptance.',
      'Do not edit app code: dispatch scoped implementation to the implementation worker with orca-team implementation --effort low|high.',
      'Do not start another principal or another copy of this session. Use native Orca mailbox supervision and worker_done; do not poll.',
    ].join(' ');
  }
  if (role === 'implementation') {
    return [
      'You are the sole OpenCode implementation worker for this task.',
      `Read ${shared} and ~/.config/orca-harness/roles/implementation.md before proceeding.`,
      'Edit only the scoped app files named by the task, run the required checks, and report with worker_done.',
      'Do not launch agents, do not act as principal, and do not treat Jev confidence as permission.',
    ].join(' ');
  }
  return [
    'You are the mainagy research worker for this task.',
    `Read ${shared} and ~/.config/orca-harness/roles/research.md before proceeding.`,
    'Research, web search, and analytics only. Do not edit app code and do not launch agents.',
    'Report sourced findings to the OpenCode principal with worker_done; escalate uncertainty instead of guessing.',
  ].join(' ');
}

function opencodeTerminal({wrapperPath, role, effort, sessionId, ...rest}) {
  return agentTerminal({
    ...rest,
    role,
    command: [wrapperPath, '--role', role, '--effort', effort, '--session', sessionId],
    ready: {name: 'check-opencode-ready', readyCheck: 'opencode', variant: effort},
  });
}

function agentTerminal({orcaPath, role, command, ready, worktree, title, focus = false, timeoutMs}) {
  const terminalCommand = command.map(shellQuotePosix).join(' ');
  const terminal = ['--terminal', '{terminal}'];
  return {
    terminalCommand,
    steps: [
      {
        name: `create-${role}-terminal`,
        argv: [
          orcaPath,
          'terminal',
          'create',
          '--worktree',
          worktree,
          '--title',
          title,
          '--command',
          terminalCommand,
          ...(focus ? ['--focus'] : []),
          '--json',
        ],
        expect: 'json',
      },
      {
        name: 'wait-tui-idle',
        argv: [
          orcaPath,
          'terminal',
          'wait',
          ...terminal,
          '--for',
          'tui-idle',
          '--timeout-ms',
          String(timeoutMs),
          '--json',
        ],
        expect: 'json',
        uses: 'terminal',
      },
      {
        ...ready,
        argv: [orcaPath, 'terminal', 'read', ...terminal, '--screen', '--json'],
        expect: 'json',
        uses: 'terminal',
        delayMs: 4000,
      },
    ],
  };
}

export function planPrincipal({
  orcaPath,
  wrapperPath,
  sessionId = buildSessionId(),
  worktree = 'current',
  title = 'OpenCode principal',
  prompt = null,
  task = null,
  taskFile = null,
  extraPrompt = null,
  focus = false,
  timeoutMs = 90_000,
}) {
  const parts = [roleActivationPrompt('principal')];
  if (extraPrompt) parts.push(extraPrompt);
  if (taskFile) parts.push(`Task file: ${taskFile}`);
  else if (task) parts.push(`Task:\n${task}`);
  const finalPrompt = prompt || parts.join('\n\n');
  const {terminalCommand, steps} = opencodeTerminal({
    orcaPath,
    wrapperPath,
    role: 'principal',
    effort: PRINCIPAL.variant,
    sessionId,
    worktree,
    title,
    focus,
    timeoutMs,
  });
  const sendArgv = [
    orcaPath,
    'terminal',
    'send',
    '--terminal',
    '{terminal}',
    '--text',
    finalPrompt,
    '--enter',
    '--wait-submit',
    '30',
    '--json',
  ];
  return {
    role: 'principal',
    receiptRole: 'principal',
    steps: [
      ...steps,
      {name: 'send-principal-prompt', argv: sendArgv, expect: 'json', uses: 'terminal'},
    ],
    sessionId,
    expectedModel: expectedModel(PRINCIPAL.variant),
    model: `${PRINCIPAL.providerID}/${PRINCIPAL.model}`,
    effort: PRINCIPAL.variant,
    worktree,
    title,
    terminalCommand,
    notes: [
      'Orca does not support effort selection for OpenCode, so a private wrapper sets the model and variant.',
      'The wrapper disables MCP and uses its own state directory; the global OpenCode configuration and saved variant are unchanged.',
      `The readiness gate requires the TUI to show ${DEEPSEEK.label} on OpenCode Go at the high variant before the prompt is sent.`,
      'After the prompt is accepted, verify the actual assistant-message model with: orca-team verify-session --session <id>.',
      'Input acceptance is not model proof; a pending assistant message stays awaiting_verification.',
    ],
  };
}

export function planImplementation({
  orcaPath,
  wrapperPath,
  taskFile,
  taskId = null,
  retryOf = null,
  sessionId = buildSessionId(),
  worktree = 'current',
  title = 'Implementation',
  effort = IMPLEMENTATION.defaultEffort,
  runId = null,
  timeoutMs = 90_000,
}) {
  const selectedEffort = normalizeEffort(effort);
  const {terminalCommand, steps} = opencodeTerminal({
    orcaPath,
    wrapperPath,
    role: 'implementation',
    effort: selectedEffort,
    sessionId,
    worktree,
    title,
    timeoutMs,
  });
  const taskArgs = retryOf
    ? ['--task', taskId, '--retry-of', retryOf]
    : ['--spec-file', taskFile];
  const argv = [
    orcaPath,
    'orchestration',
    'worker-start',
    '--terminal',
    '{terminal}',
    ...taskArgs,
    '--task-title',
    title,
    ...(runId ? ['--run', runId] : []),
    '--full',
    '--json',
  ];
  return {
    role: 'implementation',
    receiptRole: 'implementation',
    steps: [...steps, {name: 'worker-start', argv, expect: 'json', uses: 'terminal'}],
    sessionId,
    model: `${IMPLEMENTATION.providerID}/${IMPLEMENTATION.model}`,
    effort: selectedEffort,
    expectedModel: expectedModel(selectedEffort),
    worktree,
    title,
    terminalCommand,
    retryOf,
    taskId,
    notes: [
      'The worker is a separate OpenCode DeepSeek session, so the principal reviews work it did not write.',
      `Use low for narrow mechanical edits and high for behavior, architecture, or review-sensitive work (default ${IMPLEMENTATION.defaultEffort}).`,
      'The readiness gate checks the model and variant before Orca attaches the task to the terminal.',
      'After the worker replies, verify its model with: orca-team verify-session --receipt <receipt-id>.',
      'No worker-start retry is automatic; --retry-of is only used for an explicit retry of an already-settled failed task.',
    ],
  };
}

export function planResearch({
  orcaPath,
  wrapperPath,
  taskFile,
  worktree = 'current',
  title = 'Research',
  model = null,
  runId = null,
  timeoutMs = 90_000,
}) {
  const selectedModel = model ?? RESEARCH.model;
  const {terminalCommand, steps} = agentTerminal({
    orcaPath,
    role: 'research',
    command: [wrapperPath, '--model', selectedModel],
    ready: {
      name: 'check-mainagy-ready',
      readyCheck: 'mainagy',
      label: selectedModel === RESEARCH.model ? RESEARCH.label : null,
    },
    worktree,
    title,
    timeoutMs,
  });
  const argv = [
    orcaPath,
    'orchestration',
    'worker-start',
    '--terminal',
    '{terminal}',
    '--spec-file',
    taskFile,
    '--task-title',
    title,
    ...(runId ? ['--run', runId] : []),
    '--full',
    '--json',
  ];
  return {
    role: 'research',
    receiptRole: 'research',
    steps: [...steps, {name: 'worker-start-research', argv, expect: 'json', uses: 'terminal'}],
    model: `${RESEARCH.instance}/${selectedModel}`,
    worktree,
    title,
    terminalCommand,
    notes: [
      'Research runs on the mainagy instance, never on the plain agy install.',
      'The mainagy launcher skips permission prompts, so the read-only research scope is an instruction, not a technical limit. Check git status after research.',
      'The task spec must say research never edits app code. Prefer a read-only scope and sourced findings.',
      'Research reports evidence to the OpenCode principal, never directly to implementation.',
    ],
  };
}

export function planVerify({sessionId, orcaTeamPath = 'orca-team', json = true}) {
  return {
    role: 'verify',
    steps: [
      {
        name: 'verify-session',
        argv: [orcaTeamPath, 'verify-session', '--session', sessionId, ...(json ? ['--json'] : [])],
      },
    ],
    sessionId,
  };
}

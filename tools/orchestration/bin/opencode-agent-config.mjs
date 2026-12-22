#!/usr/bin/env node
import {buildOpencodeAgentConfig, writeOpencodeModelState} from '../lib/opencode-agent-config.mjs';

const [effort = 'high', stateHome] = process.argv.slice(2);
if (stateHome) writeOpencodeModelState({stateHome, effort});
process.stdout.write(JSON.stringify(buildOpencodeAgentConfig({effort})));

#!/usr/bin/env node

import { Command } from 'commander';
import { bootstrapCommand } from './commands/bootstrap.js';

const program = new Command();

program
    .name('qa-env')
    .description('DevEx CLI utility to orchestrate local test environments')
    .version('1.0.0');

program
    .command('bootstrap')
    .description('Spin up containerized mock environments, verify health, and seed test data')
    .option('-s, --smoke', 'Run a headless Playwright smoke test suite post-boot', false)
    .option('-u, --url <url>', 'Target microservice health check URL', 'http://localhost:8080')
    .action(bootstrapCommand);

program.parse(process.argv);

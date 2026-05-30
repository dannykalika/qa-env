import chalk from 'chalk';
import { execa } from 'execa';
import { waitForService } from '../utils/healthCheck.js';

interface BootstrapOptions {
    smoke: boolean;
    url: string;
}

export async function bootstrapCommand(options: BootstrapOptions): Promise<void> {
    console.log(chalk.bold.cyan('\n🚀 Initializing local Quality Engineering Environment...'));

    try {
        // Step 1: Spin up container infrastructure
        console.log(chalk.yellow('⏳ [1/4] Orchestrating Docker containers (Mock API Gateway)...'));
        await execa('docker', ['compose', 'up', '-d']);
        console.log(chalk.green('✔ Docker containers spun up successfully.'));

        // Step 2: Validate service readiness
        const targetServiceUrl = options.url || process.env.QA_ENV_URL || 'http://localhost:8080';
        console.log(chalk.yellow(`⏳ [2/4] Awaiting environment readiness at ${targetServiceUrl}...`));
        await waitForService(targetServiceUrl);
        console.log(chalk.green('✔ Mock microservices successfully validated and accepting traffic.'));

        // Step 3: Seed mock database state
        console.log(chalk.yellow('⏳ [3/4] Seeding localized database states...'));
        await execa('node', ['./scripts/seed-db.js']);
        console.log(chalk.green('✔ Local database state seeded to baseline.'));

        // Step 4: Run smoke verification tests if the flag is active
        if (options.smoke) {
            console.log(chalk.yellow('⏳ [4/4] Optional Flag Detected: Triggering parallel Playwright smoke suite...'));
            const { stdout } = await execa('npx', ['playwright', 'test', '--project=chromium']);
            console.log(stdout);
            console.log(chalk.bold.green('✨ [SUCCESS] Full local bootstrap and smoke verification passed!'));
        } else {
            console.log(chalk.bold.green('\n✨ [SUCCESS] Environment is fully ready for local testing.'));
        }

    } catch (error: any) {
        console.error(chalk.bold.red('\n✖ [BOOTSTRAP FAILED] An error occurred while orchestrating the test stack:'));
        console.error(chalk.red(error.message || error));
        process.exit(1);
    }
}

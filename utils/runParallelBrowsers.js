const { spawn } = require('child_process');
const path = require('path');

const browsers = ['chromium', 'firefox', 'webkit'];
const extraArgs = process.argv.slice(2);
const cucumberBin = path.resolve(__dirname, '..', 'node_modules', '@cucumber', 'cucumber', 'bin', 'cucumber-js');

function runBrowser(browser) {
    return new Promise((resolve) => {
        const args = [cucumberBin, '--profile', browser, ...extraArgs];
        const child = spawn(process.execPath, args, {
            env: { ...process.env, BROWSER: browser },
            stdio: ['ignore', 'pipe', 'pipe']
        });

        child.stdout.on('data', (chunk) => {
            process.stdout.write(`[${browser}] ${chunk}`);
        });

        child.stderr.on('data', (chunk) => {
            process.stderr.write(`[${browser}] ${chunk}`);
        });

        child.on('close', (code) => {
            resolve({ browser, code });
        });
    });
}

(async () => {
    console.log(`Starting parallel execution across: ${browsers.join(', ')}`);
    const results = await Promise.all(browsers.map(runBrowser));

    console.log('\n=== Parallel Cross-Browser Summary ===');
    for (const r of results) {
        console.log(`${r.browser}: exit code ${r.code}`);
    }

    const hasFailure = results.some((r) => r.code !== 0);
    process.exit(hasFailure ? 1 : 0);
})();

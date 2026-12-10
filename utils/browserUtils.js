const { chromium, firefox, webkit } = require('playwright');

/**
 * Launch the selected Playwright browser in headed mode by default.
 * Browser is read from process.env.BROWSER (chromium | firefox | webkit).
 */
async function launchBrowser() {
    const browserName = (process.env.BROWSER || 'chromium').toLowerCase();

    const browsers = {
        chromium,
        firefox,
        webkit
    };

    const selectedBrowser = browsers[browserName];

    if (!selectedBrowser) {
        throw new Error(
            `Unsupported browser: "${browserName}". Supported browsers: chromium, firefox, webkit.`
        );
    }

    const headless = process.env.HEADLESS === 'true';

    return await selectedBrowser.launch({
        headless
    });
}

module.exports = { launchBrowser };

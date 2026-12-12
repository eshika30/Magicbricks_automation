const fs = require('fs');
const path = require('path');
const {
    Before,
    BeforeAll,
    After,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { launchBrowser } = require('../utils/browserUtils');
const NewProjectsPage = require('../pages/NewProjectPage');
const ProjectDetailsPage = require('../pages/ProjectDetailsPage');
const PropertyValuationPage = require('../pages/PropertyValuationPage');
const PincodeFinderPage = require('../pages/PincodeFinderPage');
const PropertyRequirementPage = require('../pages/PropertyRequirementPage');
const HomeLoanPrepaymentPage = require('../pages/HomeLoanPrepaymentPage');
const NewProjectActions = require('../actions/NewProjectActions');
const FilterActions = require('../actions/FilterActions');
const ContactActions = require('../actions/ContactActions');
const PropertyValuationAction = require('../actions/PropertyValuationAction');
const PincodeFinderActions = require('../actions/PincodeFinderActions');
const PropertyRequirementActions = require('../actions/PropertyRequirementActions');
const HomeLoanPrepaymentActions = require('../actions/HomeLoanPrepaymentActions');

setDefaultTimeout(90000);

const browserName = (process.env.BROWSER || 'chromium').toLowerCase();
const screenshotsDir = path.resolve(__dirname, '..', 'screenshots', browserName);
const videosDir = path.resolve(__dirname, '..', 'videos', browserName);
const reportsDir = path.resolve(__dirname, '..', 'reports', browserName);

function buildScenarioBaseName(scenario) {
    const tags = (scenario.pickle && scenario.pickle.tags) || [];
    const tcTag = tags.find((t) => /^@TC_/i.test(t.name));
    const tcPrefix = tcTag ? `${tcTag.name.replace(/^@/, '')}-` : '';
    const rawName = (scenario.pickle && scenario.pickle.name) || 'scenario';
    const cleanName = rawName
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 50);
    const status = (scenario.result && scenario.result.status) || 'UNKNOWN';
    return `${browserName}-${tcPrefix}${cleanName}-${status}-${Date.now()}`;
}

BeforeAll(function () {
    fs.mkdirSync(screenshotsDir, { recursive: true });
    fs.mkdirSync(videosDir, { recursive: true });
    fs.mkdirSync(reportsDir, { recursive: true });
});

Before(async function () {
    this.browser = await launchBrowser();
    const contextOptions = {
        viewport: { width: 1366, height: 768 },
        recordVideo: {
            dir: videosDir,
            size: { width: 1366, height: 768 }
        }
    };

    const storageStatePath = process.env.PROPERTY_VALUATION_STORAGE_STATE;
    if (storageStatePath) {
        const resolvedPath = path.resolve(storageStatePath);
        if (fs.existsSync(resolvedPath)) {
            contextOptions.storageState = resolvedPath;
        } else {
            console.warn(
                `Warning: PROPERTY_VALUATION_STORAGE_STATE file not found at "${resolvedPath}". Launching browser without storage state.`
            );
        }
    }

    this.context = await this.browser.newContext(contextOptions);
    this.page = await this.context.newPage();
    this.newProjectsPage = new NewProjectsPage(this.page);
    this.projectDetailsPage = new ProjectDetailsPage(this.page);
    this.propertyValuationPage = new PropertyValuationPage(this.page);
    this.pincodeFinderPage = new PincodeFinderPage(this.page);
    this.propertyRequirementPage = new PropertyRequirementPage(this.page);
    this.homeLoanPrepaymentPage = new HomeLoanPrepaymentPage(this.page);
    this.newProjectActions = new NewProjectActions(this.newProjectsPage);
    this.filterActions = new FilterActions(this.newProjectsPage, this.newProjectActions);
    this.contactActions = new ContactActions(this.projectDetailsPage);
    this.propertyValuationAction = new PropertyValuationAction(this.propertyValuationPage);
    this.pincodeFinderActions = new PincodeFinderActions(this.pincodeFinderPage);
    this.propertyRequirementActions = new PropertyRequirementActions(this.propertyRequirementPage);
    this.homeLoanPrepaymentActions = new HomeLoanPrepaymentActions(this.homeLoanPrepaymentPage);
});

After(async function (scenario) {
    const baseName = buildScenarioBaseName(scenario);
    const video = this.page && !this.page.isClosed() ? this.page.video() : null;

    if (this.page && !this.page.isClosed()) {
        try {
            const screenshotPath = path.join(screenshotsDir, `${baseName}.png`);
            let buffer;
            try {
                buffer = await this.page.screenshot({
                    path: screenshotPath,
                    fullPage: true,
                    timeout: 8000
                });
            } catch {
                buffer = await this.page.screenshot({
                    path: screenshotPath,
                    fullPage: false,
                    timeout: 8000
                });
            }
            if (buffer && typeof this.attach === 'function') {
                await this.attach(buffer, 'image/png');
            }
        } catch (error) {
            if (!/Target page, context or browser has been closed/i.test(error.message)) {
                console.error('Screenshot capture failed:', error.message);
            }
        }
    }

    try {
        const timeout5s = new Promise((resolve) => setTimeout(resolve, 5000));
        if (this.context) {
            await Promise.race([this.context.close().catch(() => {}), timeout5s]);
        }
        if (video) {
            try {
                const videoPath = path.join(videosDir, `${baseName}.webm`);
                await video.saveAs(videoPath);
                await video.delete().catch(() => {});
            } catch (videoErr) {
                console.error('Video save failed:', videoErr.message);
            }
        }
        if (this.browser) {
            await Promise.race([this.browser.close().catch(() => {}), timeout5s]);
        }
    } catch (error) {
        console.error('Browser teardown error:', error.message);
    }
});

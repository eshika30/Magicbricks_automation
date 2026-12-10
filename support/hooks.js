const fs = require('fs');
const path = require('path');
const {
    Before,
    BeforeAll,
    After,
    Status,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { launchBrowser } = require('../utils/browserUtils');
const NewProjectsPage = require('../pages/NewProjectPage');
const ProjectDetailsPage = require('../pages/ProjectDetailsPage');
const PropertyValuationPage = require('../pages/PropertyValuationPage');
const NewProjectActions = require('../actions/NewProjectActions');
const FilterActions = require('../actions/FilterActions');
const ContactActions = require('../actions/ContactActions');
const PropertyValuationAction = require('../actions/PropertyValuationAction');

setDefaultTimeout(90000);

BeforeAll(function () {
    const screenshotsDir = path.resolve(__dirname, '..', 'screenshots');
    const reportsDir = path.resolve(__dirname, '..', 'reports');
    fs.mkdirSync(screenshotsDir, { recursive: true });
    fs.mkdirSync(reportsDir, { recursive: true });
});

Before(async function () {
    this.browser = await launchBrowser();
    this.context = await this.browser.newContext({
        viewport: { width: 1366, height: 768 }
    });
    this.page = await this.context.newPage();
    this.newProjectsPage = new NewProjectsPage(this.page);
    this.projectDetailsPage = new ProjectDetailsPage(this.page);
    this.propertyValuationPage = new PropertyValuationPage(this.page);
    this.newProjectActions = new NewProjectActions(this.newProjectsPage);
    this.filterActions = new FilterActions(this.newProjectsPage, this.newProjectActions);
    this.contactActions = new ContactActions(this.projectDetailsPage);
    this.propertyValuationAction = new PropertyValuationAction(this.propertyValuationPage);
});

After(async function (scenario) {
    if (
        scenario.result &&
        scenario.result.status === Status.FAILED &&
        this.page &&
        !this.page.isClosed()
    ) {
        try {
            const screenshotName = `failure-${Date.now()}.png`;
            const screenshotPath = path.resolve(__dirname, '..', 'screenshots', screenshotName);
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
        if (this.browser) {
            await Promise.race([this.browser.close().catch(() => {}), timeout5s]);
        }
    } catch (error) {
        console.error('Browser teardown error:', error.message);
    }
});

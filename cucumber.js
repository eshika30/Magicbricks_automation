const fs = require('fs');
const path = require('path');

for (const dir of ['reports', 'reports/chromium', 'reports/firefox', 'reports/webkit']) {
    fs.mkdirSync(path.resolve(__dirname, dir), { recursive: true });
}

const common = {
    require: ['step-definitions/**/*.js', 'support/**/*.js'],
    formatOptions: {
        snippetInterface: 'async-await'
    }
};

const allFeatureFiles = [
    'features/newProjects.feature',
    'features/PropertyValuation.feature',
    'features/pincodeFinder.feature',
    'features/propertyRequirement.feature',
    'features/homeLoanPrepayment.feature'
];

function createProfile({ paths = allFeatureFiles, tags, reportDir = 'reports', reportName = 'cucumber-report' }) {
    const profile = {
        ...common,
        paths,
        format: [
            'progress',
            'summary',
            `json:${reportDir}/${reportName}.json`,
            `html:${reportDir}/${reportName}.html`
        ]
    };

    if (tags) profile.tags = tags;
    return profile;
}

module.exports = {
    default: createProfile({ reportName: 'cucumber-report' }),
    all: createProfile({ reportName: 'cucumber-report' }),
    safe: createProfile({ tags: 'not @SubmitContact', reportName: 'safe-report' }),

    // Browser-specific profiles (used by npm scripts, VS Code Runner, and parallel launcher)
    chromium: createProfile({ reportDir: 'reports/chromium', reportName: 'cucumber-report' }),
    firefox: createProfile({ reportDir: 'reports/firefox', reportName: 'cucumber-report' }),
    webkit: createProfile({ reportDir: 'reports/webkit', reportName: 'cucumber-report' }),

    // Feature-specific profiles
    newProjects: createProfile({
        paths: ['features/newProjects.feature'],
        reportName: 'new-projects'
    }),
    propertyValuation: createProfile({
        paths: ['features/PropertyValuation.feature'],
        reportName: 'property-valuation'
    }),
    pincodeFinder: createProfile({
        paths: ['features/pincodeFinder.feature'],
        reportName: 'pincode-finder'
    }),
    propertyRequirement: createProfile({
        paths: ['features/propertyRequirement.feature'],
        reportName: 'property-requirement'
    }),
    homeLoanPrepayment: createProfile({
        paths: ['features/homeLoanPrepayment.feature'],
        reportName: 'home-loan-prepayment'
    }),

    // Tag-based profiles
    positive: createProfile({ tags: '@Positive', reportName: 'positive' }),
    negative: createProfile({ tags: '@Negative', reportName: 'negative' }),
    functional: createProfile({ tags: '@Functional', reportName: 'functional' }),
    parameterized: createProfile({ tags: '@Parameterized', reportName: 'parameterized' }),
    datadriven: createProfile({ tags: '@DataDriven', reportName: 'data-driven' })
};

module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        require: [
            'step-definitions/**/*.js',
            'support/**/*.js'
        ],
        format: [
            'progress',
            'summary',
            'json:reports/cucumber-report.json',
            'html:reports/cucumber-report.html'
        ]
    }
};

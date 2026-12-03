module.exports = {

    default: {

        paths: [
            "src/features/**/*.feature"
        ],

        requireModule: [
            "tsx/cjs"
        ],

        require: [
            "src/support/World.ts",
            "src/support/Hooks.ts",
            "src/step-definitions/**/*.ts"
        ],

        format: [
            "progress-bar",
            "html:test-results/cucumber-report.html",
            "json:test-results/cucumber-report.json"
        ],

        parallel: 1
    }
};
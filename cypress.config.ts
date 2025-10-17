import { defineConfig } from 'cypress';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';
import * as dotenv from 'dotenv';
import * as path from 'path';
// @ts-ignore - Allure plugin may not have types
import allureWriter from '@shelex/cypress-allure-plugin/writer';

// Import environment configurations
import { devConfig } from './config/environments/dev.config';
import { stagingConfig } from './config/environments/staging.config';
import { prodConfig } from './config/environments/prod.config';

// Import application configurations
import { webappConfig } from './config/applications/webapp.config';
import { adminappConfig } from './config/applications/adminapp.config';
import { mcpServerConfig } from './config/applications/mcp-server.config';
import { sharedConfig } from './config/applications/shared.config';

// Load environment variables
const envFile = process.env.NODE_ENV === 'test' ? '.env.test' : '.env';
dotenv.config({ path: path.join(__dirname, envFile) });

// Get environment configuration based on NODE_ENV
const getEnvironmentConfig = () => {
  const env = process.env.NODE_ENV || 'development';
  switch (env) {
    case 'staging':
      return stagingConfig;
    case 'production':
      return prodConfig;
    default:
      return devConfig;
  }
};

const envConfig = getEnvironmentConfig();

export default defineConfig({
  e2e: {
    // Base URL - defaults to webapp
    baseUrl: envConfig.webapp.baseUrl,

    // Spec pattern - supports both .cy.ts and .feature files
    specPattern: [
      'cypress/e2e/**/*.cy.ts',
      'cypress/features/**/*.feature',
    ],

    // Support file
    supportFile: 'cypress/support/e2e.ts',

    // Fixtures
    fixturesFolder: 'cypress/fixtures',

    // Screenshots
    screenshotsFolder: 'cypress/screenshots',
    screenshotOnRunFailure: sharedConfig.screenshots.mode === 'only-on-failure',

    // Videos
    videosFolder: 'cypress/videos',
    video: sharedConfig.video.mode,
    videoCompression: sharedConfig.video.compression,

    // Timeouts
    defaultCommandTimeout: parseInt(process.env.CYPRESS_DEFAULT_COMMAND_TIMEOUT || '10000'),
    pageLoadTimeout: parseInt(process.env.CYPRESS_PAGE_LOAD_TIMEOUT || '60000'),
    requestTimeout: parseInt(process.env.CYPRESS_REQUEST_TIMEOUT || '10000'),

    // Viewport
    viewportWidth: webappConfig.ui.defaultViewport.width,
    viewportHeight: webappConfig.ui.defaultViewport.height,

    // Test isolation and cleanup
    testIsolation: true,
    trashAssetsBeforeRuns: process.env.CYPRESS_TRASH_ASSETS_BEFORE_RUNS === 'true',

    // Retries
    retries: {
      runMode: sharedConfig.retries.runMode,
      openMode: sharedConfig.retries.openMode,
    },

    // Browser launch options
    chromeWebSecurity: false,

    // Environment variables passed to tests
    env: {
      // Application URLs
      webappBaseUrl: envConfig.webapp.baseUrl,
      adminappBaseUrl: envConfig.adminapp.baseUrl,
      mcpServerBaseUrl: envConfig.mcpServer.baseUrl,

      // Application-specific settings
      webappTimeout: webappConfig.timeout,
      adminappTimeout: adminappConfig.timeout,

      // Allure results path
      allureResultsPath: process.env.ALLURE_RESULTS_PATH || 'allure-results',

      // Feature flags
      webappFeatures: webappConfig.features,
      adminappFeatures: adminappConfig.security,

      // Test data
      webappDefaultEmail: process.env.WEBAPP_DEFAULT_EMAIL,
      webappDefaultPassword: process.env.WEBAPP_DEFAULT_PASSWORD,
      adminDefaultEmail: process.env.ADMIN_DEFAULT_EMAIL,
      adminDefaultPassword: process.env.ADMIN_DEFAULT_PASSWORD,
    },

    // Setup node events for plugins
    async setupNodeEvents(
      on: Cypress.PluginEvents,
      config: Cypress.PluginConfigOptions,
    ): Promise<Cypress.PluginConfigOptions> {
      // Cucumber preprocessor plugin
      await addCucumberPreprocessorPlugin(on, config);

      // Allure plugin
      allureWriter(on, config);

      // ESBuild bundler for TypeScript support in Cucumber
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );

      // Custom tasks can be added here
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },
        table(message: string) {
          console.table(message);
          return null;
        },
      });

      // Return updated config
      return config;
    },
  },

  // Component testing (optional - can be enabled later)
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
    specPattern: 'cypress/component/**/*.cy.ts',
  },
});


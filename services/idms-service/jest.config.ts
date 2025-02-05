import type { Config } from '@jest/types';

const jestConfig: Config.InitialOptions = {
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'js'],
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  testPathIgnorePatterns: [
    '<rootDir>/src/__tests__/mocks/',
    '<rootDir>/node_modules/'
  ],
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '^.+\\.[tj]s$': 'babel-jest'
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1', // Map relative paths ending with .js to .ts
    '^(.*)\\.js$': '$1' // Map other paths ending with .js to .ts
  },
  verbose: true
};

export default jestConfig;

const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  rootDir: __dirname,
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    url: 'http://localhost:5173/',
  },
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.js'],
  testMatch: ['<rootDir>/src/tests/**/*.test.{js,jsx}'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(png|jpe?g|gif|svg|webp|avif)$': '<rootDir>/src/tests/fileMock.js',
  },
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/'],
  collectCoverageFrom: [
    'src/components/**/*.{js,jsx}',
    'src/context/**/*.{js,jsx}',
    'src/hooks/**/*.{js,jsx}',
    'src/services/**/*.{js,jsx}',
    'src/utils/**/*.{js,jsx}',
    '!src/main.jsx',
  ],
  clearMocks: true,
  verbose: true,
};

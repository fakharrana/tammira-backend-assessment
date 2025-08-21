export default {
  testEnvironment: "node",
  verbose: true,
  testMatch: ["<rootDir>/src/tests/**/*.spec.js"],
  clearMocks: true,
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  collectCoverage: true,
  collectCoverageFrom: ["src/controllers/*.js"],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  testPathIgnorePatterns: ["/node_modules/", "/coverage/"],
  forceExit: true,
  watchPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/coverage/"],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};

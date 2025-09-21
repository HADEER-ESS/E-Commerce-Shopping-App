module.exports = {
  preset: "react-native",
  transform: {
    "^.+\\.(ts|tsx)$": "babel-jest", // Use Babel for TypeScript transformation
  },
  transformIgnorePatterns: [
    "node_modules/(?!(react-native|@react-native|@react-navigation|react-native-screens|react-native-safe-area-context)/)",
  ],
  setupFilesAfterEnv: [     // Add Jest matchers for React Native
    "@testing-library/jest-native/extend-expect",
    './node_modules/@react-native-async-storage/async-storage/jest/async-storage-mock.js',
  ],
  testEnvironment: "node", // Ensure a suitable test environment for React Native
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"], // File extensions to resolve
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy", // Mock styles
    '^@react-native-async-storage/async-storage$': '@react-native-async-storage/async-storage/jest/async-storage-mock', // Mock AsyncStorage
  },
  collectCoverage: true, // Enable coverage collection
  collectCoverageFrom: ["src/**/*.{ts,tsx}"], // Collect coverage from TS files
  coverageReporters: ["json", "lcov"], // Set coverage report formats
};

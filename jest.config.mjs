/** @type {import('jest').Config} */
const config = {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",

  // Treat TS files as ESM
  extensionsToTreatAsEsm: [".ts"],
  transform: { "^.+\\.tsx?$": ["ts-jest", { useESM: true }] },

  // Fix ESM imports that end with .js in TS
  moduleNameMapper: { "^(\\.{1,2}/.*)\\.js$": "$1" },

  testMatch: ["**/?(*.)+(spec|test).ts"],
  clearMocks: true,
};

export default config;

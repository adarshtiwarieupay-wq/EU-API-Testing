export default {
  testEnvironment: "node",
  transform: {},
  setupFilesAfterEnv: ["../../eupay-core-apis/jest.setup.js"],
  testTimeout: 30000,
  maxWorkers: 1
};

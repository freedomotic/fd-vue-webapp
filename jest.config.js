// Jest configuration for the Vue 2 / Vue CLI 4 codebase.
// Quasar components (q-btn, q-card, ...) are registered globally by
// src/quasar.js in the real app; unit tests stub them instead of
// booting the full Quasar plugin (see tests/unit/components/*).
module.exports = {
  testEnvironment: 'jsdom',
  rootDir: __dirname,
  moduleFileExtensions: ['js', 'json', 'vue'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  transform: {
    '^.+\\.vue$': '@vue/vue2-jest',
    '^.+\\.jsx?$': 'babel-jest'
  },
  testMatch: ['<rootDir>/tests/**/*.spec.js'],
  collectCoverageFrom: [
    'src/**/*.{js,vue}',
    '!src/main.js',
    '!src/quasar.js',
    '!src/router/**'
  ],
  coverageDirectory: '<rootDir>/coverage'
}

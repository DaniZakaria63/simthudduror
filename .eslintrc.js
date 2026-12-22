const forbid = group => ['error', { patterns: group }];

const APP = {
  group: ['**/app', '**/app/**'],
  message: 'Only src/app may use the app shell.',
};
const FEATURES = {
  group: ['**/features/**'],
  message: 'src/shared must not depend on a feature.',
};
const FEATURE_INTERNALS = {
  group: ['**/features/*/*'],
  message: 'Import another feature through its index.',
};
const outsideFeature = path => ({
  group: [path],
  message: 'Use @/ to import from outside the feature.',
});

module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: ['coverage/', 'android/', 'ios/'],
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
  overrides: [
    {
      files: ['src/app/**'],
      rules: { 'no-restricted-imports': forbid([FEATURE_INTERNALS]) },
    },
    {
      files: ['src/features/**'],
      excludedFiles: ['**/__tests__/**'],
      rules: {
        'no-restricted-imports': forbid([
          APP,
          FEATURE_INTERNALS,
          outsideFeature('../../*'),
        ]),
      },
    },
    {
      files: ['src/features/*/*'],
      rules: {
        'no-restricted-imports': forbid([
          APP,
          FEATURE_INTERNALS,
          outsideFeature('../*'),
        ]),
      },
    },
    {
      files: ['src/shared/**'],
      rules: { 'no-restricted-imports': forbid([APP, FEATURES]) },
    },
    {
      files: ['**/__tests__/**', 'jest.setup.js', 'src/test-utils/**'],
      env: { jest: true },
    },
  ],
};

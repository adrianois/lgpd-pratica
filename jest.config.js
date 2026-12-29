module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(js|jsx)$': ['babel-jest', { presets: ['@babel/preset-env'] }]
  },
  testPathIgnorePatterns: ['/node_modules/', '/.next/']
};
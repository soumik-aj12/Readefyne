module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        alias: {
          '@': './android/app',
          'android/app': './android/app',
        },
      },
    ],
  ],
};

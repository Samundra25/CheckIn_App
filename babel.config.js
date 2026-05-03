// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // ✅ Remove reanimated plugin — not needed in v4
  };
};
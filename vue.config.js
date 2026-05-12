const { defineConfig } = require('@vue/cli-service');
const CopyPlugin = require('copy-webpack-plugin');
const path = require('path');

module.exports = defineConfig({
  transpileDependencies: true,
  outputDir: 'docs',
  chainWebpack: config => {
    config
      .plugin('html')
      .tap(args => {
        args[0].title = '专属晶晶小宝贝的'
        return args
      });

    // Make LESS variables available in all <style lang="less"> blocks
    const lessRule = config.module.rule('less');
    lessRule
      .oneOf('vue')
      .use('style-resources')
      .loader('style-resources-loader')
      .options({
        patterns: [path.resolve(__dirname, 'src/assets/less/variables.less')],
      });
  },
  configureWebpack: {
    plugins: [
      new CopyPlugin({
        patterns: [
          { from: 'public/config/CNAME', to: '' },
          // Cesium static assets
          { from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Workers'),   to: 'cesium/Workers' },
          { from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/ThirdParty'), to: 'cesium/ThirdParty' },
          { from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Assets'),     to: 'cesium/Assets' },
          { from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Widgets'),    to: 'cesium/Widgets' },
        ],
      }),
    ],
    output: { sourcePrefix: '' },
    amd: { toUrlUndefined: true },
    resolve: {
      fallback: {
        path: false,
        fs: false,
        buffer: false,
        util: false,
      },
    },
  },
});

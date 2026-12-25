module.exports = function tailwindPlugin() {
  return {
    name: 'knowbook-tailwind-plugin',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(require('@tailwindcss/postcss'));
      return postcssOptions;
    },
    configureWebpack(config, isServer) {
      if (isServer) return {};
      return {
        devServer: {
          client: {
            overlay: {
              errors: true,
              warnings: false,
              runtimeErrors: false,
            },
          },
        },
      };
    },
  };
};
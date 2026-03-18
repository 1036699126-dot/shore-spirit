const path = require('path');

module.exports = {
    configureWebpack: {
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
                '@components': path.resolve(__dirname, 'src/components'),
                '@utils': path.resolve(__dirname, 'src/utils'),
                '@api': path.resolve(__dirname, 'src/api'),
                '@store': path.resolve(__dirname, 'src/store'),
                '@static': path.resolve(__dirname, 'src/static')
            }
        }
    },
    transpileDependencies: ['@dcloudio/uni-ui']
};

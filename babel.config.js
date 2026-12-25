module.exports = {
    presets: ['module:@react-native/babel-preset'],

    plugins: [
        'react-native-worklets/plugin',
        [ 'module-resolver',
        {
           root: ['./'],
            alias: {
                '@assets': './src/assets', // Adjust to match your actual assets path
                '@': './src',
            },
        },
    ], ],


};

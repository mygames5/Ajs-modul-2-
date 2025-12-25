const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  // Указываем точку входа (наш главный файл в src)
  entry: './src/index.js',
  // Куда складывать готовый результат
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
  },
  module: {
    rules: [
      {
        // Правило для обработки CSS файлов
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader, // Выносит CSS в отдельный файл
          'css-loader',                // Позволяет импортировать CSS в JS
        ],
      },
    ],
  },
  plugins: [
    // Автоматически создает index.html в папке dist
    new HtmlWebpackPlugin({
      template: './src/index.html', // Берет ваш шаблон из src
    }),
    // Создает отдельный файл со стилями в dist
    new MiniCssExtractPlugin(),
  ],
};
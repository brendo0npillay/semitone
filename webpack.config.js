const path = require("path");

module.exports = {
  entry: "./src/jam_buddy_ui.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  module: {
    rules: [],
  },
  mode: "development",
};
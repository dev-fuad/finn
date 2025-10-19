// Learn more https://docs.expo.io/guides/customizing-metro
import { getDefaultConfig } from "expo/metro-config";
import { withUniwindConfig } from "uniwind/metro";

const config = getDefaultConfig(__dirname);

module.exports = withUniwindConfig(config, {
  /* custom uniwind options */
  cssEntryFile: "./src/global.css",
  dtsFile: "./src/uniwind.d.ts",
});

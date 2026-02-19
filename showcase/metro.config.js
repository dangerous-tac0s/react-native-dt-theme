const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const themeRoot = path.resolve(projectRoot, '..');

const config = getDefaultConfig(projectRoot);

// Watch the parent theme package for live changes to dist/
config.watchFolders = [themeRoot];

// Only resolve node_modules from the showcase project
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

// Block the parent's node_modules to prevent duplicate native module registration
// (e.g., react-native-safe-area-context, react-native-svg loaded from both places)
const parentNodeModules = path.resolve(themeRoot, 'node_modules');
const escapedPath = parentNodeModules.replace(/[/\\]/g, '[/\\\\]');
config.resolver.blockList = [
  new RegExp(`^${escapedPath}[/\\\\].*$`),
];

module.exports = config;

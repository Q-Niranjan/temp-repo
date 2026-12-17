const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const sdkRoot = path.resolve(projectRoot, '../agent-sdk');

const config = getDefaultConfig(projectRoot);

// Prefer built package output only (avoids watching SDK node_modules → ENOSPC).
config.watchFolders = [
  path.resolve(sdkRoot, 'base/native/dist'),
  path.resolve(sdkRoot, 'form/native/dist'),
  path.resolve(sdkRoot, 'feature-intake-form/native/dist'),
];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

config.resolver.blockList = [
  ...(Array.isArray(config.resolver.blockList)
    ? config.resolver.blockList
    : config.resolver.blockList
      ? [config.resolver.blockList]
      : []),
  /agent-sdk\/[^/]+\/(?:native|core)\/node_modules\/.*/,
];

module.exports = config;

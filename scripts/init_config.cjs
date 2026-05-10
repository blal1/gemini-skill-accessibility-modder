const fs = require('fs');
const path = require('path');

/**
 * Creates a template JSON config for the scaffolding script.
 * Usage: node init_config.cjs <output_path>
 */

const outputPath = process.argv[2] || 'mod_config.json';

const configTemplate = {
    "namespace": "YourNamespace",
    "modName": "YourModName",
    "author": "YourName",
    "developer": "GameDeveloper",
    "gameName": "GameName",
    "gamePath": "C:\\Path\\To\\Game",
    "targetFramework": "net6.0",
    "runtimeFolder": "net6"
};

fs.writeFileSync(outputPath, JSON.stringify(configTemplate, null, 4));
console.log(`Created config template at: ${outputPath}`);
console.log('Update this file with your project details before running scaffold.cjs');

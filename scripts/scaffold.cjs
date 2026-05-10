const fs = require('fs');
const path = require('path');

/**
 * Scaffolds an accessibility mod project.
 * Usage: node scaffold.cjs <loader> <json_config_path> <output_dir>
 * 
 * Config JSON format:
 * {
 *   "namespace": "MyMod",
 *   "modName": "MyAccessibilityMod",
 *   "author": "AuthorName",
 *   "developer": "GameDev",
 *   "gameName": "MyGame",
 *   "gamePath": "C:\\Games\\MyGame",
 *   "targetFramework": "net6.0",
 *   "runtimeFolder": "net6"
 * }
 */

const loader = process.argv[2]; // bepinex or melonloader
const configPath = process.argv[3];
const outputDir = process.argv[4];

if (!loader || !configPath || !outputDir) {
    console.error('Usage: node scaffold.cjs <loader> <json_config_path> <output_dir>');
    process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

const assetsDir = path.join(__dirname, '..', 'assets');
const loaderAssets = path.join(assetsDir, loader);
const sharedAssets = path.join(assetsDir, 'shared');

const replacements = {
    'NAMESPACE': config.namespace,
    'MODNAME': config.modName,
    'AUTOR': config.author,
    'ENTWICKLER': config.developer,
    'SPIELNAME': config.gameName,
    'SPIELORDNER': config.gamePath,
    'TARGET_FRAMEWORK': config.targetFramework,
    'RUNTIME_ORDNER': config.runtimeFolder
};

function processFile(src, dest) {
    if (!fs.existsSync(src)) {
        console.warn(`Warning: Source file not found: ${src}`);
        return;
    }
    let content = fs.readFileSync(src, 'utf8');
    for (const [key, value] of Object.entries(replacements)) {
        const regex = new RegExp(key, 'g');
        content = content.replace(regex, value);
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
    console.log(`Created: ${dest}`);
}

const files = [
    { src: path.join(loaderAssets, 'csproj.template'), dest: `${config.modName}.csproj` },
    { src: path.join(loaderAssets, 'Main.cs.template'), dest: 'Main.cs' },
    { src: path.join(loaderAssets, 'ScreenReader.cs.template'), dest: 'ScreenReader.cs' },
    { src: path.join(loaderAssets, 'ModConfig.cs.template'), dest: 'ModConfig.cs' },
    { src: path.join(loaderAssets, 'DebugLogger.cs.template'), dest: 'DebugLogger.cs' },
    { src: path.join(sharedAssets, 'Loc.cs.template'), dest: 'Loc.cs' },
    { src: path.join(sharedAssets, 'AccessStateManager.cs.template'), dest: 'AccessStateManager.cs' },
    { src: path.join(sharedAssets, 'ReflectionHelper.cs.template'), dest: 'ReflectionHelper.cs' },
    { src: path.join(sharedAssets, 'Handler.cs.template'), dest: 'Handler.cs' },
    { src: path.join(sharedAssets, 'game-api.md.template'), dest: 'docs/game-api.md' },
    { src: path.join(sharedAssets, 'project_status.md.template'), dest: 'docs/project_status.md' }
];

files.forEach(f => {
    const destPath = path.join(outputDir, f.dest);
    processFile(f.src, destPath);
});

console.log('Scaffolding complete!');

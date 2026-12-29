const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "android-web");
const files = ["index.html", "styles.css", "manifest.webmanifest", "sw.js"];
const directories = ["assets", "data", "js", "vendor"];

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(webDir, file));
}

for (const directory of directories) {
  fs.cpSync(path.join(root, directory), path.join(webDir, directory), {
    recursive: true,
    force: true,
    filter: (source) => ![".DS_Store", "icon.icns", "icon.ico"].includes(path.basename(source))
  });
}

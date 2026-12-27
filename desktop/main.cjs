const { app, BrowserWindow, dialog, shell } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const entryFile = path.resolve(__dirname, "..", "index.html");
const entryUrl = pathToFileURL(entryFile).href;

function openExternalUrl(url) {
  if (!url.startsWith("https://")) return;
  shell.openExternal(url).catch((error) => {
    console.error("Impossible d'ouvrir le lien externe :", error);
  });
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1360,
    height: 920,
    minWidth: 760,
    minHeight: 620,
    show: false,
    backgroundColor: "#ffffff",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.once("ready-to-show", () => window.show());
  window.webContents.setWindowOpenHandler(({ url }) => {
    openExternalUrl(url);
    return { action: "deny" };
  });
  window.webContents.on("will-navigate", (event, url) => {
    if (url === entryUrl || url.startsWith(`${entryUrl}#`)) return;
    event.preventDefault();
    openExternalUrl(url);
  });

  window.loadFile(entryFile).catch((error) => {
    console.error("Impossible de charger BinfoLingo :", error);
    dialog.showErrorBox("BinfoLingo n'a pas pu démarrer", error.message);
    app.quit();
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId("fr.binfolingo.desktop");
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}).catch((error) => {
  console.error("Erreur au démarrage de BinfoLingo :", error);
  dialog.showErrorBox("BinfoLingo n'a pas pu démarrer", error.message);
  app.quit();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

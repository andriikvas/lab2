const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.on('save-survey', (event, data) => {
  const filePath = path.join(__dirname, 'survey_results.txt');
  fs.appendFile(filePath, data + "\n------------------\n", (err) => {
    if (err) throw err;
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
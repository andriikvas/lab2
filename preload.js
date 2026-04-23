const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveSurvey: (data) => ipcRenderer.send('save-survey', data)
});
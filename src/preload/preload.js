const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Notification window
  onShowJoke: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('show-joke', handler);
    return () => ipcRenderer.removeListener('show-joke', handler);
  },

  // Add-joke window
  saveJoke: (joke) => ipcRenderer.invoke('save-joke', joke),
  saveJokes: (jokes) => ipcRenderer.invoke('save-jokes', jokes),
  getAllJokes: () => ipcRenderer.invoke('get-all-jokes'),
  deleteJoke: (id) => ipcRenderer.invoke('delete-joke', id),
  getCategories: () => ipcRenderer.invoke('get-categories'),
  onFocusInput: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('focus-input', handler);
    return () => ipcRenderer.removeListener('focus-input', handler);
  }
});

const { app, ipcMain } = require('electron');
const ConfigStore = require('./config-store');
const JokeStore = require('./joke-store');
const JokeScheduler = require('./scheduler');
const TrayManager = require('./tray');
const NotificationWindow = require('./notification-window');
const AddJokeWindow = require('./add-joke-window');

// Keep references to prevent garbage collection
let configStore;
let jokeStore;
let scheduler;
let tray;
let notificationWin;
let addJokeWin;

// Prevent quitting when all windows close
app.on('window-all-closed', () => {});

app.on('before-quit', () => {
  global.appQuitting = true;
});

app.whenReady().then(() => {
  // Hide from Dock - tray only
  if (app.dock) app.dock.hide();

  // Init data
  const userDataPath = app.getPath('userData');
  configStore = new ConfigStore(userDataPath);
  jokeStore = new JokeStore(userDataPath);

  // Init notification window (singleton)
  notificationWin = new NotificationWindow();

  // Init add-joke window (singleton)
  addJokeWin = new AddJokeWindow();

  // Init scheduler
  scheduler = new JokeScheduler(jokeStore, (text, category) => {
    notificationWin.show(text, category);
  });

  // Restore saved settings
  const savedFrequency = configStore.get('frequencyMinutes');
  const savedPaused = configStore.get('paused');
  scheduler.setFrequency(savedFrequency);
  scheduler.setPaused(savedPaused);
  scheduler.start();

  // Init tray
  tray = new TrayManager({
    triggerJoke: () => {
      scheduler.triggerNow();
    },
    showAddJokeWindow: () => {
      addJokeWin.show();
    },
    togglePause: (paused) => {
      scheduler.setPaused(paused);
      configStore.set('paused', paused);
    },
    setFrequency: (minutes) => {
      scheduler.setFrequency(minutes);
      configStore.set('frequencyMinutes', minutes);
    },
    quit: () => {
      global.appQuitting = true;
      app.quit();
    }
  });

  // Sync tray state with restored config
  if (savedPaused) {
    tray.setPaused(true);
  }
  tray.setFrequency(savedFrequency);

  // IPC handlers
  ipcMain.handle('save-joke', (_event, joke) => {
    jokeStore.addPersonal(joke.text, joke.category);
    return { success: true };
  });

  ipcMain.handle('save-jokes', (_event, jokes) => {
    jokeStore.addMultiplePersonal(jokes);
    return { success: true };
  });

  ipcMain.handle('get-all-jokes', () => {
    return jokeStore.getAllJokes();
  });

  ipcMain.handle('delete-joke', (_event, id) => {
    return jokeStore.deletePersonal(id);
  });

  ipcMain.handle('get-categories', () => {
    const { JOKE_CATEGORIES } = require('./jokes-builtin');
    return JOKE_CATEGORIES;
  });
});

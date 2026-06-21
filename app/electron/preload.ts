import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('kairos', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
  window: {
    minimize: () => ipcRenderer.invoke('kairos:window-minimize'),
    maximize: () => ipcRenderer.invoke('kairos:window-maximize'),
    close: () => ipcRenderer.invoke('kairos:window-close'),
    isMaximized: () => ipcRenderer.invoke('kairos:window-is-maximized') as Promise<boolean>,
  },
})

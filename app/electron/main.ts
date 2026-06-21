import { app, BrowserWindow, ipcMain, shell } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'
import { spawn, ChildProcess } from 'child_process'
import fs from 'fs'

import http from 'http'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Setup crash logging
const logCrash = (error: any) => {
  try {
    const logDir = app.getPath('userData')
    const logPath = path.join(logDir, 'kairos-crash.log')
    const time = new Date().toISOString()
    const msg = `[${time}] ${error instanceof Error ? error.stack : error}\n`
    fs.appendFileSync(logPath, msg)
  } catch (e) {
    console.error('Failed to write crash log:', e)
  }
}

process.on('uncaughtException', (err) => {
  logCrash(err)
  app.quit()
})

process.on('unhandledRejection', (err) => {
  logCrash(err)
})

let mainWindow: BrowserWindow | null = null
let pyProcess: ChildProcess | null = null

function startBackend() {
  const pythonCmd = process.platform === 'win32' ? 'python' : 'python3'
  const serverPath = path.join(__dirname, '../../server.py')
  
  console.log(`[Electron] Spawning python backend: ${serverPath}`)
  
  const logDir = app.getPath('userData')
  const logPath = path.join(logDir, 'kairos-backend.log')
  
  try {
    const logStream = fs.createWriteStream(logPath, { flags: 'a' })
    logStream.write(`\n--- Backend Spawn Attempt: ${new Date().toISOString()} ---\n`)
    
    pyProcess = spawn(pythonCmd, [serverPath], {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: false,
      windowsHide: true
    })
    
    pyProcess.stdout?.on('data', (data) => {
      logStream.write(data)
    })
    
    pyProcess.stderr?.on('data', (data) => {
      logStream.write(data)
    })
    
    pyProcess.on('error', (err) => {
      console.error('[Electron] Failed to start backend process:', err)
      logStream.write(`[Error spawning process] ${err.stack || err}\n`)
    })
    
    pyProcess.on('exit', (code, signal) => {
      console.log(`[Electron] Backend process exited with code ${code} and signal ${signal}`)
      logStream.write(`[Exit] Code: ${code}, Signal: ${signal}\n`)
    })
  } catch (err) {
    console.error('[Electron] Error setting up backend logging:', err)
  }
}

function stopBackend() {
  if (pyProcess) {
    console.log('[Electron] Requesting clean backend shutdown')
    const req = http.request({
      hostname: '127.0.0.1',
      port: 8765,
      path: '/shutdown',
      method: 'POST',
      timeout: 500
    }, (res) => {
      console.log(`[Electron] Graceful shutdown response: ${res.statusCode}`)
    })
    req.on('error', () => {
      console.log('[Electron] Graceful shutdown request failed (already offline)')
    })
    req.end()

    const processToKill = pyProcess
    pyProcess = null
    setTimeout(() => {
      if (processToKill.exitCode === null) {
        console.log('[Electron] Force killing python backend')
        processToKill.kill()
      }
    }, 800)
  }
}

function registerWindowIpc() {
  ipcMain.handle('kairos:window-minimize', (event) => {
    BrowserWindow.fromWebContents(event.sender)?.minimize()
  })

  ipcMain.handle('kairos:window-maximize', (event) => {
    const win = BrowserWindow.fromWebContents(event.sender)
    if (win?.isMaximized()) {
      win.unmaximize()
    } else {
      win?.maximize()
    }
  })

  ipcMain.handle('kairos:window-close', (event) => {
    BrowserWindow.fromWebContents(event.sender)?.close()
  })

  ipcMain.handle('kairos:window-is-maximized', (event) => {
    return BrowserWindow.fromWebContents(event.sender)?.isMaximized() ?? false
  })
}

function createWindow() {
  const isDev = process.env.VITE_DEV_SERVER_URL ? true : false
  const iconPath = isDev
    ? path.join(__dirname, '../public/logo.png')
    : path.join(__dirname, '../dist/logo.png')

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1200,
    minHeight: 800,
    show: false,
    backgroundColor: '#060a12',
    title: 'KAIROS',
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#060a12',
      symbolColor: '#94a3b8',
      height: 36,
    },
    icon: iconPath,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.kairos.assistant')
  
  // Configure app to autostart with Windows login by default
  try {
    app.setLoginItemSettings({
      openAtLogin: true,
      path: process.execPath
    })
    console.log('[Electron] Successfully registered autostart on login')
  } catch (err) {
    console.error('[Electron] Failed to register autostart on login:', err)
  }

  startBackend()
  registerWindowIpc()
  createWindow()
})

app.on('window-all-closed', () => {
  stopBackend()
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    startBackend()
    createWindow()
  }
})

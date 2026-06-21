Set WshShell = CreateObject("WScript.Shell")
' Start Ollama serve silently in the background
WshShell.Run "cmd /c ollama serve", 0, False
WScript.Sleep 2000

' Start the Electron app silently (which spawns the Python server automatically!)
WshShell.Run "cmd /c npm --prefix C:\Users\Default.L-HCG-9FVVGS3\OneDrive\Desktop\Kairos\app run dev", 0, False

import os
import shutil
import win32com.client
from PIL import Image

SRC_DIR = r"C:\Users\Default.L-HCG-9FVVGS3\OneDrive\Desktop\Kairos"
DIST_DIR = os.path.join(SRC_DIR, "KAIROS_App")
ELECTRON_DIST = os.path.join(SRC_DIR, "app", "node_modules", "electron", "dist")

def clean_and_recreate_dir(path):
    if not os.path.exists(path):
        os.makedirs(path)
        return

    print(f"Cleaning existing directory with lock-resilient logic: {path}")
    # Remove files and directories except resources/local_models and resources/models
    for item in os.listdir(path):
        item_path = os.path.join(path, item)
        if item == "resources":
            # Clean resources directory selectively
            for sub_item in os.listdir(item_path):
                sub_path = os.path.join(item_path, sub_item)
                if sub_item in ("local_models", "models"):
                    print(f"Preserving model folder to prevent file lock issues: {sub_item}")
                    continue
                if os.path.isdir(sub_path):
                    shutil.rmtree(sub_path, ignore_errors=True)
                else:
                    try:
                        os.remove(sub_path)
                    except Exception as e:
                        print(f"Could not remove resource file {sub_item}: {e}")
        else:
            if os.path.isdir(item_path):
                shutil.rmtree(item_path, ignore_errors=True)
            else:
                try:
                    os.remove(item_path)
                except Exception as e:
                    print(f"Could not remove root file {item}: {e}")

def copy_dir_selective(src, dst):
    os.makedirs(dst, exist_ok=True)
    for item in os.listdir(src):
        s = os.path.join(src, item)
        d = os.path.join(dst, item)
        if os.path.isdir(s):
            copy_dir_selective(s, d)
        else:
            try:
                shutil.copy2(s, d)
            except Exception as e:
                print(f"Warning: failed to copy {item} to {dst}: {e}")

def copy_electron_binaries():
    print("Copying Electron binaries...")
    # Copy all files and folders from electron dist to KAIROS_App
    for item in os.listdir(ELECTRON_DIST):
        s = os.path.join(ELECTRON_DIST, item)
        d = os.path.join(DIST_DIR, item)
        if os.path.isdir(s):
            copy_dir_selective(s, d)
        else:
            shutil.copy2(s, d)


def setup_app_resources():
    print("Setting up Electron app resources...")
    resources_dir = os.path.join(DIST_DIR, "resources")
    default_app_asar = os.path.join(resources_dir, "default_app.asar")
    if os.path.exists(default_app_asar):
        try:
            os.remove(default_app_asar)
            print("Removed default_app.asar")
        except Exception as e:
            print(f"Failed to remove default_app.asar: {e}")

    app_resources_dir = os.path.join(resources_dir, "app")
    if os.path.exists(app_resources_dir):
        shutil.rmtree(app_resources_dir, ignore_errors=True)
    os.makedirs(app_resources_dir, exist_ok=True)

    # Copy frontend compiled app (dist)
    shutil.copytree(
        os.path.join(SRC_DIR, "app", "dist"),
        os.path.join(app_resources_dir, "dist")
    )
    # Copy electron compiled scripts (dist-electron)
    shutil.copytree(
        os.path.join(SRC_DIR, "app", "dist-electron"),
        os.path.join(app_resources_dir, "dist-electron")
    )
    # Copy package.json
    shutil.copy2(
        os.path.join(SRC_DIR, "app", "package.json"),
        os.path.join(app_resources_dir, "package.json")
    )
    print("App resources copied successfully.")

def copy_python_backend():
    print("Copying Python backend files...")
    resources_dir = os.path.join(DIST_DIR, "resources")
    os.makedirs(resources_dir, exist_ok=True)
    
    backend_files = [
        "server.py", "pipeline.py", "services.py", "memory.py",
        "thinker.py", "voice.py", "executor.py", "actor.py",
        "council.py", "config.py", "registry.py", "context_loader.py",
        "custom_instructions.md", ".env",
        "skills.py", "doctor.py", "context.md", "client_manager.py"
    ]
    for file in backend_files:
        src_file = os.path.join(SRC_DIR, file)
        dst_file = os.path.join(resources_dir, file)
        if os.path.exists(src_file):
            try:
                shutil.copy2(src_file, dst_file)
                print(f"Copied: {file} to resources")
            except Exception as e:
                print(f"Warning: Failed to copy {file} (might be locked): {e}")

    # Copy any model directories if they exist, but do it safely/selectively to prevent lock errors
    model_dirs = ["local_models", "models", "skills", "mcp_servers"]
    for md in model_dirs:
        src_path = os.path.join(SRC_DIR, md)
        dst_path = os.path.join(resources_dir, md)
        if os.path.exists(src_path) and os.path.isdir(src_path):
            if md in ("local_models", "models") and os.path.exists(dst_path):
                # Copy new files inside selectively rather than copytree which fails if dest exists
                print(f"Directory {md} already exists in resources, syncing new/updated files selectively...")
                for root, dirs, files in os.walk(src_path):
                    rel_path = os.path.relpath(root, src_path)
                    target_dir = dst_path if rel_path == "." else os.path.join(dst_path, rel_path)
                    os.makedirs(target_dir, exist_ok=True)
                    for file in files:
                        s_file = os.path.join(root, file)
                        d_file = os.path.join(target_dir, file)
                        # Only copy if different or doesn't exist
                        if not os.path.exists(d_file) or os.path.getmtime(s_file) > os.path.getmtime(d_file):
                            try:
                                shutil.copy2(s_file, d_file)
                                print(f"Synced model file: {os.path.join(rel_path, file)}")
                            except Exception as e:
                                print(f"Warning: Failed to sync model file {file}: {e}")
            else:
                if os.path.exists(dst_path):
                    shutil.rmtree(dst_path, ignore_errors=True)
                shutil.copytree(src_path, dst_path)
                print(f"Copied directory: {md} to resources")

def rename_executable():
    print("Renaming electron.exe to KAIROS.exe...")
    electron_exe = os.path.join(DIST_DIR, "electron.exe")
    kairos_exe = os.path.join(DIST_DIR, "KAIROS.exe")
    if os.path.exists(electron_exe):
        if os.path.exists(kairos_exe):
            try:
                os.remove(kairos_exe)
            except Exception as e:
                print(f"Warning: could not remove old KAIROS.exe: {e}")
        
        import time
        max_attempts = 5
        for attempt in range(1, max_attempts + 1):
            try:
                os.rename(electron_exe, kairos_exe)
                print("Executable renamed successfully.")
                return
            except PermissionError as e:
                if attempt == max_attempts:
                    raise e
                print(f"Rename failed (locked by another process, e.g. AV scan). Retrying in 1s... (Attempt {attempt}/{max_attempts})")
                time.sleep(1.0)


def create_ico_from_png(png_path, ico_path):
    print(f"Converting {png_path} to ICO format...")
    try:
        img = Image.open(png_path)
        # Resize to standard icon sizes and save
        icon_sizes = [(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]
        img.save(ico_path, format="ICO", sizes=icon_sizes)
        print(f"Icon saved successfully at: {ico_path}")
        return True
    except Exception as e:
        print(f"Failed to convert PNG to ICO: {e}")
        return False

def setup_shortcut(icon_path=None):
    print("Configuring Start Menu shortcut...")
    shortcut_path = r"C:\Users\Default.L-HCG-9FVVGS3\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\KAIROS.lnk"
    target_exe = os.path.join(DIST_DIR, "KAIROS.exe")

    shell = win32com.client.Dispatch("WScript.Shell")
    shortcut = shell.CreateShortcut(shortcut_path)
    shortcut.TargetPath = target_exe
    shortcut.WorkingDirectory = DIST_DIR
    shortcut.Description = "KAIROS — Premium desktop AI assistant"
    if icon_path and os.path.exists(icon_path):
        shortcut.IconLocation = icon_path
    shortcut.Save()
    print("Shortcut updated successfully.")

def watch_python_backend():
    import time
    print("\n==================================================")
    print(" KAIROS Build Watcher Active")
    print(" Watching root Python files for changes...")
    print(" Press Ctrl+C to stop.")
    print("==================================================")
    
    resources_dir = os.path.join(DIST_DIR, "resources")
    os.makedirs(resources_dir, exist_ok=True)
    
    backend_files = [
        "server.py", "pipeline.py", "services.py", "memory.py",
        "thinker.py", "voice.py", "executor.py", "actor.py",
        "council.py", "config.py", "registry.py", "context_loader.py",
        "custom_instructions.md", ".env", "skills.py", "doctor.py", "context.md"
    ]
    
    # Store initial mtimes
    mtimes = {}
    for file in backend_files:
        src_file = os.path.join(SRC_DIR, file)
        if os.path.exists(src_file):
            mtimes[file] = os.path.getmtime(src_file)
            
    try:
        while True:
            time.sleep(1.0)
            for file in backend_files:
                src_file = os.path.join(SRC_DIR, file)
                if os.path.exists(src_file):
                    current_mtime = os.path.getmtime(src_file)
                    last_mtime = mtimes.get(file, 0.0)
                    if current_mtime > last_mtime:
                        dst_file = os.path.join(resources_dir, file)
                        try:
                            shutil.copy2(src_file, dst_file)
                            mtimes[file] = current_mtime
                            print(f"[{time.strftime('%H:%M:%S')}] Sync: '{file}' -> resources/")
                        except Exception as e:
                            print(f"Failed to sync '{file}': {e}")
    except KeyboardInterrupt:
        print("\nWatcher stopped.")

def main():
    import sys
    if "--watch" in sys.argv:
        watch_python_backend()
        return

    # Make sure we clean/recreate the release folder
    clean_and_recreate_dir(DIST_DIR)
    
    # 1. Copy Electron binaries
    copy_electron_binaries()
    
    # 2. Setup app resources
    setup_app_resources()
    
    # 3. Copy python backend server
    copy_python_backend()
    
    # 4. Rename electron.exe
    rename_executable()
    
    # 5. Convert transparent Echo Double K logo to ICO and apply it
    # We will search for transparent double K PNG first
    brain_dir = r"C:\Users\Default.L-HCG-9FVVGS3\.gemini\antigravity-ide\brain\36f42437-6c30-4a0b-bfa9-90ed179820b9"
    logo_png = None
    
    # Priority: transparent echo double K -> raw echo double K -> concept A monogram
    prefixes = ["concept_echo_double_k_transparent", "concept_echo_double_k_", "concept_a_monogram_"]
    for prefix in prefixes:
        for file in os.listdir(brain_dir):
            if file.startswith(prefix) and file.endswith(".png"):
                logo_png = os.path.join(brain_dir, file)
                break
        if logo_png:
            break
            
    ico_path = None
    if logo_png:
        ico_dest = os.path.join(DIST_DIR, "kairos.ico")
        if create_ico_from_png(logo_png, ico_dest):
            ico_path = ico_dest
            # Copy to resources folder as well for BrowserWindow icon path matching
            shutil.copy2(ico_dest, os.path.join(DIST_DIR, "resources", "kairos.ico"))
            print("Copied icon to resources/kairos.ico")

    # 6. Setup shortcut pointing to packaged exe
    setup_shortcut(ico_path)
    print("All tasks completed successfully!")

if __name__ == "__main__":
    main()

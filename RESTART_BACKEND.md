# 🔄 Restart Backend Server - Quick Guide

## ⚡ Image Upload Feature Ready!

The image upload code is ready, but the backend needs to be restarted to activate it.

---

## 🎯 Quick Restart (Windows)

### Option 1: Using Terminal (Recommended)

1. **Stop Current Backend:**
   - Find the terminal/PowerShell window running the backend
   - Press `Ctrl + C` to stop the server
   - You should see the prompt return

2. **Start Backend with New Code:**
   ```bash
   cd d:\QProjects\rest\backend
   npm start
   ```

3. **Verify:**
   ```
   🚀 Server running on port 5000
   ✅ MongoDB Connected Successfully
   ```

---

### Option 2: Kill Process & Restart

If you can't find the terminal:

1. **Kill the process:**
   ```powershell
   # Find the process
   Get-Process -Name node | Where-Object {$_.Path -like "*QProjects*"} | Stop-Process -Force
   
   # Or simply kill all node processes (careful!)
   taskkill /F /IM node.exe
   ```

2. **Start fresh:**
   ```bash
   cd d:\QProjects\rest\backend
   npm start
   ```

---

### Option 3: Using Task Manager

1. Open **Task Manager** (Ctrl + Shift + Esc)
2. Go to **Details** tab
3. Find **node.exe** processes
4. Right-click → **End task**
5. Restart backend:
   ```bash
   cd d:\QProjects\rest\backend
   npm start
   ```

---

## ✅ After Restart

Once the backend is running with the new code, you'll be able to:

1. **Upload images** in Menu Manager
2. **See upload button** with toggle options
3. **Preview images** before saving
4. **Mix uploaded images and emojis**

---

## 🧪 Test the Feature

1. **Open Menu Manager:**
   - `http://localhost:3000`
   - Login
   - Dashboard → "Menu Management"

2. **Look for:**
   ```
   Image
   ┌──────────────────────────────┐
   │ [Emoji/Text] [Upload Image]  │ ← NEW buttons!
   └──────────────────────────────┘
   ```

3. **Click "Upload Image"**
4. **Select an image file**
5. **See preview**
6. **Save item**
7. **Image uploaded!** ✅

---

## 🔍 Verify Backend is Updated

After restart, check the console output should show:
```
🚀 Server running on port 5000
✅ MongoDB Connected Successfully
```

And the uploads folder should exist:
```
backend/
  └── uploads/     ← Created folder for images
```

---

## 📸 Ready to Upload!

Once restarted, your Menu Manager will have the new upload interface ready to use!

**Features available:**
- ✅ Upload images from device
- ✅ Preview before saving
- ✅ Toggle between emoji and image
- ✅ 5MB file size limit
- ✅ Support JPG, PNG, GIF, WebP

---

**Restart the backend and start uploading food photos!** 🎉

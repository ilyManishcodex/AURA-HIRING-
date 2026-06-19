# 🚀 AURA Setup Checklist

Print this or follow along digitally to set up your semantic hiring system.

## Pre-Flight Check (1 minute)

- [ ] You have administrator access to your computer
- [ ] You have internet connection (for downloading packages)
- [ ] You have at least 2GB free disk space
- [ ] Ports 3000 and 8000 are available (not in use)

## Installation Phase 1: Prerequisites (5-10 minutes)

### Install Node.js & npm
- [ ] Download from https://nodejs.org/ (LTS version)
- [ ] Run the installer
- [ ] Choose "Add to PATH" during installation
- [ ] Close and reopen your terminal/CMD
- [ ] Verify: `node --version` (should show v14 or higher)
- [ ] Verify: `npm --version` (should show version number)

### Install Python
- [ ] Download from https://www.python.org/ (version 3.8 or higher)
- [ ] Run the installer
- [ ] **CHECK**: "Add Python to PATH" during installation
- [ ] Close and reopen your terminal/CMD
- [ ] Verify: `python --version` (should show Python 3.x)

## Installation Phase 2: Clone/Prepare Project (2 minutes)

- [ ] Navigate to your project folder in terminal/CMD:
  ```bash
  cd path\to\semantic_hiring_system
  ```
- [ ] Verify you see these files:
  - [ ] `index.html`
  - [ ] `app.js`
  - [ ] `style.css`
  - [ ] `server.js`
  - [ ] `package.json`
  - [ ] `backend/api.py`
  - [ ] `backend/requirements.txt`

## Installation Phase 3: Setup Frontend (3-5 minutes)

- [ ] Install Node dependencies:
  ```bash
  npm install
  ```
  (This creates `node_modules` folder - safe to delete later)

- [ ] Verify `node_modules` folder was created

## Installation Phase 4: Setup Backend (5-10 minutes)

- [ ] Navigate to backend folder:
  ```bash
  cd backend
  ```

- [ ] Create Python virtual environment:
  ```bash
  python -m venv venv
  ```
  (This creates `venv` folder - takes 1-2 minutes)

- [ ] Activate virtual environment:
  ```bash
  # Windows:
  venv\Scripts\activate
  
  # macOS/Linux:
  source venv/bin/activate
  ```
  (You should see `(venv)` in your terminal prompt)

- [ ] Install Python dependencies:
  ```bash
  pip install -r requirements.txt
  ```
  (This downloads and installs packages - takes 2-5 minutes)

- [ ] Go back to project root:
  ```bash
  cd ..
  ```

## Launch Phase: Start the Application (1-2 minutes)

### Quick Launch (Easiest)

**Windows Users:**
- [ ] Double-click `run_all.bat`
- [ ] Two terminal windows should open
- [ ] Wait 5-10 seconds for both to initialize

**macOS/Linux Users:**
- [ ] Open terminal in project directory
- [ ] Run:
  ```bash
  chmod +x run_all.sh
  ./run_all.sh
  ```
- [ ] Both servers should start

### Manual Launch (If Above Doesn't Work)

**Terminal/CMD Window 1 - Backend:**
```bash
cd backend
python -m uvicorn backend.api:app --reload --port 8000
```

**Terminal/CMD Window 2 - Frontend:**
```bash
npm start
```

Wait for both to show they're running (you'll see messages like "Uvicorn running on" and "Server listening on")

## Access Phase: Open in Browser (30 seconds)

- [ ] Open your web browser
- [ ] Go to: **http://localhost:3000**
- [ ] You should see the AURA dashboard

## Verification Phase: Confirm It's Working (1-2 minutes)

### In Your Browser:
- [ ] You see "AURA" logo in top-left
- [ ] You see two candidate names (Elena Rodriguez, David Chen)
- [ ] You can click on each candidate
- [ ] You can see match scores
- [ ] You can navigate to "Bias Auditing" and "Overview" tabs

### In Terminal/CMD:
**Backend terminal should show:**
- [ ] "Application startup complete" message
- [ ] "GET /api/candidates" requests logged
- [ ] No error messages in red

**Frontend terminal should show:**
- [ ] "Server listening on PORT 3000"
- [ ] No "Cannot find module" errors

## Troubleshooting - If Something Went Wrong

### Port Already in Use
**Problem**: Error about port 3000 or 8000 in use

**Solution**:
1. Find what's using the port:
   ```bash
   # Windows:
   netstat -ano | findstr :3000
   
   # macOS/Linux:
   lsof -i :3000
   ```
2. Kill the process using the port number, or
3. Change the port in `server.js` (line 4) or `backend/api.py` (line 104)

### Module Not Found
**Problem**: "Cannot find module 'express'" or "No module named 'fastapi'"

**Solution**:
```bash
# For Node:
npm install

# For Python:
cd backend
python -m venv venv
# Activate venv (see above)
pip install -r requirements.txt
```

### Virtual Environment Won't Activate
**Problem**: "(venv)" doesn't appear in terminal

**Solution**:
```bash
# Try this instead:
# Windows - PowerShell:
.\venv\Scripts\Activate.ps1

# Windows - CMD:
venv\Scripts\activate.bat

# If you get execution policy error:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Backend Not Connecting
**Problem**: Frontend shows mock data only, not enriched scores

**Solution**:
1. Check backend terminal - it should show "Application startup complete"
2. Verify the port is 8000 (in backend terminal)
3. Refresh the browser (Ctrl+R)
4. Check browser DevTools console (F12) for errors
5. Restart both servers

### No Candidates Showing
**Problem**: Empty list

**Solution**:
1. Check backend is running and logging requests
2. Verify no JavaScript errors in browser console (F12)
3. Verify `mock_data.js` exists and is loaded
4. Restart the frontend server

## Keeping It Running

- [ ] Keep both terminal windows open while using the app
- [ ] Don't close the terminals unless you want to stop the app
- [ ] To stop: Press `Ctrl+C` in each terminal
- [ ] To restart: Run the startup command again

## Optional Customization

Once it's running, you can customize:

1. **Port Numbers**: 
   - Frontend port: Change `PORT = 3000` in `server.js`
   - Backend port: Change `port=8000` in `backend/api.py`

2. **Candidate Data**: 
   - Edit `mock_data.js` to add your own candidates
   - Restart both servers

3. **UI Colors**: 
   - Edit CSS variables in top of `style.css`
   - Refresh browser to see changes

4. **Scoring Algorithm**: 
   - Edit `backend/hybrid_scorer.py` for custom scoring
   - Restart backend

## Next Steps

### Immediate
- [ ] Explore the candidate profiles
- [ ] Check out all navigation menu items
- [ ] Read the Overview section to learn about the system

### Soon
- [ ] Read [README.md](README.md) for detailed documentation
- [ ] Read [QUICKSTART.md](QUICKSTART.md) for quick reference
- [ ] Review the code to understand how it works

### Future
- [ ] Add your own candidate data
- [ ] Integrate with your ATS system
- [ ] Customize the scoring algorithm
- [ ] Deploy to production

---

## 🎉 You Did It!

If you can see the AURA dashboard in your browser at http://localhost:3000, you have successfully set up a complete semantic hiring system!

**Congratulations!** 🚀

---

## Quick Reference Commands

```bash
# Navigate to project:
cd /path/to/semantic_hiring_system

# Start everything at once (Windows):
run_all.bat

# Start everything at once (macOS/Linux):
./run_all.sh

# Start backend manually:
cd backend
python -m uvicorn backend.api:app --reload --port 8000

# Start frontend manually:
npm start

# Stop servers:
# Press Ctrl+C in each terminal

# Deactivate Python virtual environment:
deactivate
```

---

**Need help?** Check [README.md](README.md) for comprehensive documentation.

**Happy Recruiting!** 🎯

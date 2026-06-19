# ⚡ Quick Start Guide

Get the AURA Semantic Hiring System running in 5 minutes!

## 🎯 Quick Setup

### Windows Users (Easiest)

1. **Download & Install Prerequisites**
   - [Node.js](https://nodejs.org/) (LTS version recommended)
   - [Python 3.8+](https://www.python.org/)

2. **Run the Startup Script**
   ```bash
   double-click run_all.bat
   ```
   
   That's it! Two terminal windows will open:
   - One for the backend (port 8000)
   - One for the frontend (port 3000)

3. **Open in Browser**
   - Go to: http://localhost:3000

### macOS/Linux Users

1. **Install Prerequisites**
   ```bash
   # Install Node.js and Python (if not already installed)
   # Check: node --version && python3 --version
   ```

2. **Make Script Executable & Run**
   ```bash
   chmod +x run_all.sh
   ./run_all.sh
   ```

3. **Open in Browser**
   - Go to: http://localhost:3000

## 🚀 What to Expect

When you open http://localhost:3000, you'll see:

1. **Dashboard View** (default)
   - Left panel: List of candidate ranked by match score
   - Right panel: Detailed candidate profile
   - Click any candidate to see their full profile

2. **Navigation Menu** (left sidebar)
   - **Dashboard** - Candidate ranking and matching
   - **Candidates** - Candidate list (default view)
   - **Overview** - System explanation and architecture
   - **Bias Auditing** - Fairness metrics and monitoring

## 📊 Understanding the Scores

The system shows three key metrics:

- **Match Score (Hybrid)**: 40% Vector Match + 60% LLM Trust Score
- **Vector Score**: Technical skill similarity (semantic embedding)
- **Success Forecast**: Probability of long-term success based on historical data

## 🔧 Manual Setup (If Script Doesn't Work)

### Terminal 1 - Start Backend

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn backend.api:app --reload --host 0.0.0.0 --port 8000
```

### Terminal 2 - Start Frontend

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.

## ✅ Verify It's Working

You should see:
- ✅ Two candidates (Elena Rodriguez, David Chen)
- ✅ Match scores displayed
- ✅ Interactive radar chart for each candidate
- ✅ AI summary and predictions

## ❌ Troubleshooting

| Issue | Solution |
|-------|----------|
| "Port 3000 already in use" | Change port in `server.js` line 4 |
| "Port 8000 already in use" | Change port in backend `api:py` line 104 |
| "Module not found" | Run `npm install` or `pip install -r requirements.txt` |
| "Node/Python not found" | Reinstall Node.js or Python, restart terminal |
| "Backend not connecting" | Check both servers are running in separate terminals |

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Explore the code in `app.js` for frontend logic
- Check `backend/api.py` for API endpoints
- Review `style.css` for UI customization

## 🎉 Done!

You now have a fully functional semantic hiring system! 

Try clicking on different candidates to see:
- AI-generated summaries
- Skills radar charts
- Predictive success forecasts
- Career context timeline
- Platform activity signals

---

Need help? Check [README.md](README.md) for detailed troubleshooting.

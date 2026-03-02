# Quick Start Guide - City Issue Reporting Platform

## 🚀 Get Started in 5 Minutes

### Step 1: Install MongoDB (Skip if already installed)

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run the installer and follow instructions
3. MongoDB will start as a service automatically

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

---

### Step 2: Start the Backend Server

```bash
# Navigate to backend folder
cd backend

# Install dependencies (first time only)
npm install

# Start the server
npm start
```

**Expected Output:**
```
Server running on port 5000
MongoDB connected successfully
```

✅ Backend is ready! It's running on `http://localhost:5000`

---

### Step 3: Open the Frontend

#### Option A: Simple Browser Open
1. Open File Explorer
2. Navigate to `frontend` folder
3. Double-click `index.html`

#### Option B: Using Local Web Server (Recommended)

**Using Python (if installed):**
```bash
cd frontend
python -m http.server 8000
```

**Using Node.js:**
```bash
cd frontend
npx http-server
```

Then open your browser and go to:
- `http://localhost:8000` (if using Python)
- `http://127.0.0.1:8080` (if using http-server)

✅ Application is ready to use!

---

## 📝 Quick Usage

### 1. Report an Issue
1. Click **"Report Issue"** tab
2. Fill in your details (Name, Email)
3. Select issue category (e.g., Pothole, Garbage)
4. Add description and location
5. Click **"Submit Complaint"**
6. ⭐ Save your Complaint ID!

### 2. Track Your Complaint
1. Click **"Track Complaints"** tab
2. Enter your Complaint ID or Email
3. Click **"Search"** button
4. Click on any complaint to see full details
5. View status history and updates

### 3. View Statistics
1. Click **"Statistics"** tab
2. See total complaints and resolution rate
3. View breakdown by status, category, and priority
4. Click **"Refresh"** to update data

---

## 🧪 Test with Sample Data

### Create a Sample Complaint via API

```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Large pothole affecting traffic",
    "description": "Dangerous pothole on Main Street causing traffic hazard",
    "category": "Pothole",
    "priority": "High",
    "location": {
      "address": "123 Main Street, City"
    },
    "reporter": {
      "name": "Test User",
      "email": "test@example.com",
      "phone": "+1-555-0123"
    }
  }'
```

This will return a response with a `complaintId` - use this ID to track the complaint!

---

## 🔧 Configuration

### Change Backend Port

Open `backend/.env`:
```env
PORT=3000  # Change from 5000 to 3000
MONGODB_URI=mongodb://localhost:27017/complaint-system
```

### Change MongoDB Connection

For MongoDB Atlas (cloud database):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/complaint-system
```

---

## 📊 API Endpoints Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/complaints` | Create new complaint |
| GET | `/api/complaints` | List all complaints |
| GET | `/api/complaints/:id` | Get complaint details |
| PATCH | `/api/complaints/:id/status` | Update status |
| PATCH | `/api/complaints/:id/close` | Close complaint |
| GET | `/api/complaints/stats/all` | Get statistics |
| DELETE | `/api/complaints/:id` | Delete complaint |

---

## ❌ Troubleshooting

### "Cannot connect to backend"
- ✓ Is backend running on port 5000?
- ✓ Are there any error messages in backend console?
- ✓ Check that MongoDB is running

### "MongoDB connection refused"
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### "Port 5000 is already in use"
```bash
# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Frontend shows "400 Bad Request"
- Check if all required fields in the form are filled
- Verify API endpoint URL in browser console
- Check backend console for error messages

---

## 📚 Documentation

- **README.md** - Complete project documentation
- **API_DOCS.md** - Detailed API endpoint documentation
- **This File** - Quick start guide

---

## 🎯 Next Steps

1. ✅ Report a few test complaints to populate the system
2. ✅ Explore the tracking and statistics features
3. ✅ Review the API documentation for advanced features
4. ✅ Consider adding email notifications (future feature)
5. ✅ Plan deployment for production use

---

## 💡 Pro Tips

**For Best Experience:**
- Use Chrome or Firefox for best compatibility
- Keep backend console open to see logs
- Test with multiple categories to see statistics
- Use the API directly for batch operations

**For Development:**
- Use `npm run dev` for auto-reload on file changes
- Check browser console (F12) for frontend errors
- Check backend console for API errors
- Use cURL or Postman to test API endpoints

---

## 🚀 Production Deployment

When ready to deploy:
1. Add authentication (JWT tokens)
2. Enable HTTPS/SSL
3. Set up environment-specific configs
4. Implement rate limiting
5. Add input validation
6. Set up email notifications
7. Configure CORS for specific domains
8. Use a production database
9. Add logging and monitoring
10. Set up automated backups

---

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review API_DOCS.md for API reference
- Check browser console for frontend errors
- Check backend console for server errors
- Review MongoDB logs for database issues

---

**Enjoy your City Issue Reporting Platform!** 🌟

Report issues, Track progress, Make your city better!

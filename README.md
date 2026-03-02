# City Issue Reporting Platform

A web-based platform where citizens can report city infrastructure issues like potholes, garbage, street lights, water leakage, and other society-related problems. The system tracks complaint status in real-time and provides updates when status changes.

## Features

✅ **Report Issues** - Citizens can easily report various city issues with detailed information
✅ **Multiple Categories** - Pothole, Garbage, Street Light, Water Leakage, Road Damage, Illegal Dumping, Stray Animals, Drainage Problem, Noise Pollution, and more
✅ **Status Tracking** - Real-time complaint status tracking with status history
✅ **Priority Levels** - Issues can be marked as Low, Medium, High, or Urgent
✅ **Location Tracking** - Support for address and GPS coordinates
✅ **Image Upload Ready** - Framework for attaching images to complaints
✅ **Statistics Dashboard** - View system statistics and complaint breakdowns
✅ **Search & Filter** - Search complaints by ID or email, filter by status and category
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
✅ **Status History** - Complete history of status changes for each complaint

## Project Structure

```
complaint-system/
├── backend/
│   ├── models/
│   │   └── Complaint.js          # MongoDB schema for complaints
│   ├── controllers/
│   │   └── complaintController.js # Business logic for API operations
│   ├── routes/
│   │   └── complaints.js          # API endpoint routes
│   ├── server.js                  # Express server setup
│   ├── package.json               # Node.js dependencies
│   └── .env                       # Environment configuration
│
└── frontend/
    ├── index.html                 # Main HTML file
    └── assets/
        ├── style.css              # Styling
        └── script.js              # Frontend functionality
```

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with responsive design
- **Vanilla JavaScript** - DOM manipulation and API calls

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)
- **npm** or **yarn** - Package manager (comes with Node.js)

## Installation & Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already created with default settings)
# Configure MongoDB connection if needed

# Start the server
npm start
# For development with auto-reload:
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### 2. Frontend Setup

```bash
# No installation needed - pure HTML/CSS/JavaScript
# Simply open the index.html file in a web browser

# Option 1: Direct file open
# Navigate to: file:///path/to/complaint-system/frontend/index.html

# Option 2: Using a local server (recommended)
cd frontend
python -m http.server 8000
# Or using Node.js:
npx http-server
```

**Frontend will run on:** `http://localhost:8000` (or similar)

## Configuration

### Backend Configuration (.env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/complaint-system
NODE_ENV=development
```

For MongoDB Atlas (cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/complaint-system
```

## API Endpoints

### Create Complaint
```
POST /api/complaints
Content-Type: application/json

{
  "title": "Large pothole on Main Street",
  "description": "Dangerous pothole that needs immediate repair",
  "category": "Pothole",
  "priority": "High",
  "location": {
    "address": "123 Main Street, City",
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "reporter": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-0123"
  }
}
```

### Get All Complaints
```
GET /api/complaints
GET /api/complaints?status=In Progress
GET /api/complaints?category=Pothole
GET /api/complaints?page=1&limit=10
```

### Get Complaint by ID
```
GET /api/complaints/:complaintId
```

### Update Complaint Status
```
PATCH /api/complaints/:complaintId/status
Content-Type: application/json

{
  "status": "In Progress",
  "remarks": "Work started on repair",
  "assignedTo": "John Smith"
}
```

### Close Complaint
```
PATCH /api/complaints/:complaintId/close
Content-Type: application/json

{
  "status": "Resolved",
  "resolution": "Pothole has been filled and road surface smoothed"
}
```

### Get Statistics
```
GET /api/complaints/stats/all
```

### Delete Complaint
```
DELETE /api/complaints/:complaintId
```

## Available Complaint Categories

- Pothole
- Garbage
- Street Light
- Water Leakage
- Road Damage
- Illegal Dumping
- Stray Animals
- Drainage Problem
- Noise Pollution
- Other

## Available Status Levels

- Registered
- Under Review
- Assigned
- In Progress
- Resolved
- Closed
- Rejected

## Available Priority Levels

- Low
- Medium
- High
- Urgent

## Usage Guide

### Reporting an Issue
1. Navigate to the "Report Issue" tab
2. Fill in your personal information
3. Select the issue category
4. Provide a detailed description
5. Enter the location of the issue
6. Optionally add precise GPS coordinates
7. Set priority level
8. Click "Submit Complaint"
9. Save your Complaint ID for tracking

### Tracking Complaints
1. Go to "Track Complaints" tab
2. Search by Complaint ID or your email
3. View status and current progress
4. Click on any complaint card to see full details
5. Use filters to view complaints by status or category

### Viewing Statistics
1. Check the "Statistics" tab
2. View total complaints and resolution rate
3. See breakdown by status, category, and priority
4. Click "Refresh Statistics" to update data

## Database Models

### Complaint Schema

```javascript
{
  complaintId: String (UUID),
  title: String,
  description: String,
  category: String,
  location: {
    address: String,
    latitude: Number,
    longitude: Number
  },
  status: String (enum),
  priority: String (enum),
  reporter: {
    name: String,
    email: String,
    phone: String
  },
  images: [String],
  statusHistory: [{
    status: String,
    updatedAt: Date,
    remarks: String
  }],
  assignedTo: String,
  resolution: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Future Enhancements

- [ ] Email notifications on status changes
- [ ] Image upload and gallery
- [ ] Google Maps integration
- [ ] User authentication and accounts
- [ ] Comment system on complaints
- [ ] Mobile app (React Native/Flutter)
- [ ] Admin dashboard
- [ ] Real-time notifications (WebSocket)
- [ ] SMS alerts
- [ ] File attachments support
- [ ] Social sharing features
- [ ] Performance metrics and KPIs

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** Ensure MongoDB is running
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in .env or kill the process using port 5000

### CORS Error
**Solution:** Ensure API_BASE_URL in script.js matches your backend URL

### Frontend Won't Connect to Backend
- Check that backend is running on the correct port
- Verify API_BASE_URL in script.js
- Check browser console for error messages
- Ensure CORS is enabled on backend

## Security Notes

This is a basic implementation. For production deployment:
- Add input validation and sanitization
- Implement user authentication
- Add rate limiting
- Use HTTPS
- Secure API keys and secrets
- Implement proper authorization
- Add request validation middleware
- Consider adding spam/duplicate detection

## License

This project is open source and available for educational and community use.

## Support

For issues, bugs, or feature requests, please create an issue or contact the development team.

---

**Happy reporting! Together we can make our city better.** 🌟

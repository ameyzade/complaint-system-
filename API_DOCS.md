# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. Create a New Complaint
**POST** `/complaints`

Creates a new complaint in the system.

#### Request Body
```json
{
  "title": "Large pothole on Main Street",
  "description": "There is a large and dangerous pothole on Main Street near the intersection with Oak Avenue. It's approximately 2 feet wide and 6 inches deep.",
  "category": "Pothole",
  "priority": "High",
  "location": {
    "address": "123 Main Street, Springfield, IL 62701",
    "latitude": 39.7617,
    "longitude": -89.6549
  },
  "reporter": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1-555-0123"
  }
}
```

#### Response (201 Created)
```json
{
  "message": "Complaint registered successfully",
  "complaint": {
    "complaintId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Large pothole on Main Street",
    "description": "There is a large and dangerous pothole...",
    "category": "Pothole",
    "priority": "High",
    "status": "Registered",
    "location": {
      "address": "123 Main Street, Springfield, IL 62701",
      "latitude": 39.7617,
      "longitude": -89.6549
    },
    "reporter": {
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+1-555-0123"
    },
    "statusHistory": [
      {
        "status": "Registered",
        "updatedAt": "2024-03-02T10:30:00.000Z"
      }
    ],
    "createdAt": "2024-03-02T10:30:00.000Z",
    "updatedAt": "2024-03-02T10:30:00.000Z"
  }
}
```

---

### 2. Get All Complaints
**GET** `/complaints`

Retrieves list of all complaints with optional filtering and pagination.

#### Query Parameters
- `status` (optional) - Filter by status (Registered, Under Review, Assigned, In Progress, Resolved, Closed, Rejected)
- `category` (optional) - Filter by category
- `page` (optional) - Page number for pagination (default: 1)
- `limit` (optional) - Number of results per page (default: 10)

#### Example Requests
```
GET /complaints
GET /complaints?status=In Progress
GET /complaints?category=Pothole&page=1&limit=20
GET /complaints?status=Resolved&category=Street Light
```

#### Response (200 OK)
```json
{
  "total": 45,
  "page": 1,
  "limit": 10,
  "pages": 5,
  "complaints": [
    {
      "complaintId": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Large pothole on Main Street",
      "description": "There is a large and dangerous pothole...",
      "category": "Pothole",
      "priority": "High",
      "status": "In Progress",
      "location": {
        "address": "123 Main Street, Springfield, IL 62701",
        "latitude": 39.7617,
        "longitude": -89.6549
      },
      "reporter": {
        "name": "John Doe",
        "email": "john.doe@example.com",
        "phone": "+1-555-0123"
      },
      "statusHistory": [
        {
          "status": "Registered",
          "updatedAt": "2024-03-02T10:30:00.000Z"
        },
        {
          "status": "Under Review",
          "updatedAt": "2024-03-02T11:00:00.000Z"
        }
      ],
      "createdAt": "2024-03-02T10:30:00.000Z",
      "updatedAt": "2024-03-02T11:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Complaint by ID
**GET** `/complaints/:complaintId`

Retrieves a specific complaint with all details.

#### Example Request
```
GET /complaints/550e8400-e29b-41d4-a716-446655440000
```

#### Response (200 OK)
```json
{
  "complaintId": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Large pothole on Main Street",
  "description": "There is a large and dangerous pothole...",
  "category": "Pothole",
  "priority": "High",
  "status": "In Progress",
  "location": {
    "address": "123 Main Street, Springfield, IL 62701",
    "latitude": 39.7617,
    "longitude": -89.6549
  },
  "reporter": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1-555-0123"
  },
  "assignedTo": "John Smith (Public Works)",
  "statusHistory": [
    {
      "status": "Registered",
      "updatedAt": "2024-03-02T10:30:00.000Z"
    },
    {
      "status": "Under Review",
      "updatedAt": "2024-03-02T11:00:00.000Z",
      "remarks": "Verified and prioritized"
    },
    {
      "status": "Assigned",
      "updatedAt": "2024-03-02T14:00:00.000Z",
      "remarks": "Assigned to Public Works department"
    },
    {
      "status": "In Progress",
      "updatedAt": "2024-03-02T15:30:00.000Z",
      "remarks": "Repair work started"
    }
  ],
  "createdAt": "2024-03-02T10:30:00.000Z",
  "updatedAt": "2024-03-02T15:30:00.000Z"
}
```

#### Error Response (404 Not Found)
```json
{
  "error": "Complaint not found"
}
```

---

### 4. Update Complaint Status
**PATCH** `/complaints/:complaintId/status`

Updates the status of a complaint and optionally assigns it to staff.

#### Request Body
```json
{
  "status": "In Progress",
  "remarks": "Work started on repair",
  "assignedTo": "John Smith"
}
```

#### Response (200 OK)
```json
{
  "message": "Complaint status updated successfully",
  "complaint": {
    "complaintId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Large pothole on Main Street",
    "status": "In Progress",
    "assignedTo": "John Smith",
    "statusHistory": [
      {
        "status": "Registered",
        "updatedAt": "2024-03-02T10:30:00.000Z"
      },
      {
        "status": "In Progress",
        "updatedAt": "2024-03-02T15:30:00.000Z",
        "remarks": "Work started on repair"
      }
    ],
    "updatedAt": "2024-03-02T15:30:00.000Z"
  }
}
```

---

### 5. Close Complaint with Resolution
**PATCH** `/complaints/:complaintId/close`

Closes a complaint and records the resolution.

#### Request Body
```json
{
  "status": "Resolved",
  "resolution": "Pothole has been filled with quality asphalt and the road surface has been smoothed. Quality inspection completed."
}
```

#### Response (200 OK)
```json
{
  "message": "Complaint closed successfully",
  "complaint": {
    "complaintId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Large pothole on Main Street",
    "status": "Resolved",
    "resolution": "Pothole has been filled with quality asphalt...",
    "statusHistory": [
      {
        "status": "Registered",
        "updatedAt": "2024-03-02T10:30:00.000Z"
      },
      {
        "status": "In Progress",
        "updatedAt": "2024-03-02T15:30:00.000Z"
      },
      {
        "status": "Resolved",
        "updatedAt": "2024-03-02T16:00:00.000Z",
        "remarks": "Pothole has been filled with quality asphalt..."
      }
    ],
    "updatedAt": "2024-03-02T16:00:00.000Z"
  }
}
```

---

### 6. Get Statistics
**GET** `/complaints/stats/all`

Retrieves system statistics about all complaints.

#### Example Request
```
GET /complaints/stats/all
```

#### Response (200 OK)
```json
{
  "totalComplaints": 45,
  "statusBreakdown": [
    {
      "_id": "Registered",
      "count": 5
    },
    {
      "_id": "Under Review",
      "count": 8
    },
    {
      "_id": "Assigned",
      "count": 12
    },
    {
      "_id": "In Progress",
      "count": 10
    },
    {
      "_id": "Resolved",
      "count": 8
    },
    {
      "_id": "Closed",
      "count": 2
    }
  ],
  "categoryBreakdown": [
    {
      "_id": "Pothole",
      "count": 12
    },
    {
      "_id": "Garbage",
      "count": 8
    },
    {
      "_id": "Street Light",
      "count": 10
    },
    {
      "_id": "Water Leakage",
      "count": 5
    },
    {
      "_id": "Road Damage",
      "count": 6
    },
    {
      "_id": "Other",
      "count": 4
    }
  ],
  "priorityBreakdown": [
    {
      "_id": "Low",
      "count": 10
    },
    {
      "_id": "Medium",
      "count": 20
    },
    {
      "_id": "High",
      "count": 12
    },
    {
      "_id": "Urgent",
      "count": 3
    }
  ]
}
```

---

### 7. Delete Complaint
**DELETE** `/complaints/:complaintId`

Deletes a complaint from the system.

#### Example Request
```
DELETE /complaints/550e8400-e29b-41d4-a716-446655440000
```

#### Response (200 OK)
```json
{
  "message": "Complaint deleted successfully"
}
```

#### Error Response (404 Not Found)
```json
{
  "error": "Complaint not found"
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request parameters |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 404 Not Found
```json
{
  "error": "Complaint not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Error message",
  "message": "Detailed error description"
}
```

---

## Testing with cURL

### Create a complaint
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Broken street light",
    "description": "Street light at the corner is broken",
    "category": "Street Light",
    "priority": "Medium",
    "location": {
      "address": "Main St & Oak Ave"
    },
    "reporter": {
      "name": "Jane Smith",
      "email": "jane@example.com"
    }
  }'
```

### Get all complaints
```bash
curl http://localhost:5000/api/complaints
```

### Get filtered complaints
```bash
curl "http://localhost:5000/api/complaints?status=In%20Progress&category=Pothole"
```

### Get complaint details
```bash
curl http://localhost:5000/api/complaints/COMPLAINT_ID
```

### Update status
```bash
curl -X PATCH http://localhost:5000/api/complaints/COMPLAINT_ID/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "In Progress",
    "remarks": "Work started"
  }'
```

### Get statistics
```bash
curl http://localhost:5000/api/complaints/stats/all
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production, consider implementing:
- Per-IP rate limiting
- Per-user rate limiting
- Request throttling

---

## Authentication

Currently, the API is open and requires no authentication. For production, implement:
- JWT tokens
- OAuth2
- API keys
- User authentication

---

## CORS

The API has CORS enabled for all origins. For production, restrict CORS to specific domains:
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

---

## Versioning

Current API version: v1
Future versions may be available at `/api/v2`, etc.

---

Last Updated: March 2, 2024

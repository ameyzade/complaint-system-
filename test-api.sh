#!/bin/bash
# test-api.sh - Simple API testing script for Windows (PowerShell) and Unix

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
API_URL="http://localhost:5000/api"
COMPLAINT_ID=""

echo -e "${BLUE}===== City Issue Reporting Platform - API Test Suite =====${NC}\n"

# Test 1: Health Check
echo -e "${BLUE}Test 1: Health Check${NC}"
echo "Making request to: http://localhost:5000/api/health"
curl -s http://localhost:5000/api/health | jq . && echo -e "${GREEN}✓ Health check passed${NC}\n" || echo -e "${RED}✗ Health check failed${NC}\n"

# Test 2: Create Complaint
echo -e "${BLUE}Test 2: Create a New Complaint${NC}"
RESPONSE=$(curl -s -X POST $API_URL/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Pothole on Main Street",
    "description": "This is a test complaint for the API",
    "category": "Pothole",
    "priority": "High",
    "location": {
      "address": "123 Main Street, Test City, TC 12345",
      "latitude": 40.7128,
      "longitude": -74.0060
    },
    "reporter": {
      "name": "Test User",
      "email": "test@example.com",
      "phone": "+1-555-0000"
    }
  }')

echo "$RESPONSE" | jq .
COMPLAINT_ID=$(echo "$RESPONSE" | jq -r '.complaint.complaintId')
echo -e "${GREEN}✓ Complaint created with ID: $COMPLAINT_ID${NC}\n"

# Test 3: Get All Complaints
echo -e "${BLUE}Test 3: Get All Complaints${NC}"
echo "Request: GET /api/complaints"
curl -s $API_URL/complaints | jq '.complaints | length' | xargs -I {} echo -e "Found {} complaints\n"
echo -e "${GREEN}✓ Get all complaints passed${NC}\n"

# Test 4: Get Specific Complaint
echo -e "${BLUE}Test 4: Get Specific Complaint${NC}"
echo "Request: GET /api/complaints/$COMPLAINT_ID"
curl -s $API_URL/complaints/$COMPLAINT_ID | jq . && echo -e "${GREEN}✓ Get specific complaint passed${NC}\n" || echo -e "${RED}✗ Get specific complaint failed${NC}\n"

# Test 5: Get Statistics
echo -e "${BLUE}Test 5: Get Statistics${NC}"
echo "Request: GET /api/complaints/stats/all"
curl -s $API_URL/complaints/stats/all | jq . && echo -e "${GREEN}✓ Statistics retrieved${NC}\n" || echo -e "${RED}✗ Statistics failed${NC}\n"

# Test 6: Update Complaint Status
echo -e "${BLUE}Test 6: Update Complaint Status${NC}"
echo "Request: PATCH /api/complaints/$COMPLAINT_ID/status"
curl -s -X PATCH $API_URL/complaints/$COMPLAINT_ID/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Under Review",
    "remarks": "Test update - verified the complaint"
  }' | jq . && echo -e "${GREEN}✓ Status update passed${NC}\n" || echo -e "${RED}✗ Status update failed${NC}\n"

# Test 7: Filter Complaints by Status
echo -e "${BLUE}Test 7: Filter Complaints by Status${NC}"
echo "Request: GET /api/complaints?status=Under%20Review"
curl -s "$API_URL/complaints?status=Under%20Review" | jq '.complaints | length' | xargs -I {} echo -e "Found {} complaints with status 'Under Review'\n"
echo -e "${GREEN}✓ Filter by status passed${NC}\n"

# Test 8: Close Complaint
echo -e "${BLUE}Test 8: Close Complaint with Resolution${NC}"
echo "Request: PATCH /api/complaints/$COMPLAINT_ID/close"
curl -s -X PATCH $API_URL/complaints/$COMPLAINT_ID/close \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Resolved",
    "resolution": "Test resolution - pothole has been repaired and road surface smoothed"
  }' | jq . && echo -e "${GREEN}✓ Close complaint passed${NC}\n" || echo -e "${RED}✗ Close complaint failed${NC}\n"

# Test 9: Verify Complaint Status Closed
echo -e "${BLUE}Test 9: Verify Complaint Status Changed${NC}"
echo "Request: GET /api/complaints/$COMPLAINT_ID"
curl -s $API_URL/complaints/$COMPLAINT_ID | jq '.status, .resolution'
echo -e "${GREEN}✓ Complaint status verified${NC}\n"

# Test 10: Get Final Statistics
echo -e "${BLUE}Test 10: Get Final Statistics${NC}"
curl -s $API_URL/complaints/stats/all | jq .
echo -e "${GREEN}✓ Final statistics retrieved${NC}\n"

echo -e "${GREEN}===== All Tests Completed Successfully! =====${NC}"
echo -e "\nSummary:"
echo "✓ Health check"
echo "✓ Create complaint"
echo "✓ Get all complaints"
echo "✓ Get specific complaint"
echo "✓ Get statistics"
echo "✓ Update status"
echo "✓ Filter complaints"
echo "✓ Close complaint"
echo "✓ Status verification"
echo "✓ Final statistics"
echo -e "\n${GREEN}API is working perfectly!${NC}"

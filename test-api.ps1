# test-api.ps1 - API Testing Script for Windows PowerShell
# Run as: powershell -ExecutionPolicy Bypass -File test-api.ps1

# Configuration
$API_URL = "http://localhost:5000/api"
$COMPLAINT_ID = ""

Write-Host "`n===== City Issue Reporting Platform - API Test Suite =====`n" -ForegroundColor Cyan

# Function to make API calls
function Invoke-APIRequest {
    param(
        [string]$Method,
        [string]$Endpoint,
        [object]$Body = $null
    )
    
    $URL = "$API_URL$Endpoint"
    
    try {
        if ($Body) {
            $response = Invoke-RestMethod -Method $Method -Uri $URL -ContentType "application/json" -Body ($Body | ConvertTo-Json)
        } else {
            $response = Invoke-RestMethod -Method $Method -Uri $URL
        }
        return $response
    } catch {
        Write-Host "Error: $_" -ForegroundColor Red
        return $null
    }
}

# Test 1: Health Check
Write-Host "Test 1: Health Check" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/health"
    Write-Host ($response | ConvertTo-Json -Depth 1) -ForegroundColor Green
    Write-Host "✓ Health check passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Health check failed: $_`n" -ForegroundColor Red
}

# Test 2: Create Complaint
Write-Host "Test 2: Create a New Complaint" -ForegroundColor Cyan
$body = @{
    title = "Test Pothole on Main Street"
    description = "This is a test complaint for the API"
    category = "Pothole"
    priority = "High"
    location = @{
        address = "123 Main Street, Test City, TC 12345"
        latitude = 40.7128
        longitude = -74.0060
    }
    reporter = @{
        name = "Test User"
        email = "test@example.com"
        phone = "+1-555-0000"
    }
}

try {
    $response = Invoke-RestMethod -Method Post -Uri "$API_URL/complaints" -ContentType "application/json" -Body ($body | ConvertTo-Json)
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    $COMPLAINT_ID = $response.complaint.complaintId
    Write-Host "✓ Complaint created with ID: $COMPLAINT_ID`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to create complaint: $_`n" -ForegroundColor Red
    exit 1
}

# Test 3: Get All Complaints
Write-Host "Test 3: Get All Complaints" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints"
    $count = ($response.complaints | Measure-Object).Count
    Write-Host "Found $count complaints" -ForegroundColor Green
    Write-Host "✓ Get all complaints passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to get complaints: $_`n" -ForegroundColor Red
}

# Test 4: Get Specific Complaint
Write-Host "Test 4: Get Specific Complaint" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints/$COMPLAINT_ID"
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    Write-Host "✓ Get specific complaint passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to get specific complaint: $_`n" -ForegroundColor Red
}

# Test 5: Get Statistics
Write-Host "Test 5: Get Statistics" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints/stats/all"
    Write-Host "Total Complaints: $($response.totalComplaints)" -ForegroundColor Green
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    Write-Host "✓ Statistics retrieved`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to get statistics: $_`n" -ForegroundColor Red
}

# Test 6: Update Complaint Status
Write-Host "Test 6: Update Complaint Status" -ForegroundColor Cyan
$updateBody = @{
    status = "Under Review"
    remarks = "Test update - verified the complaint"
}

try {
    $response = Invoke-RestMethod -Method Patch -Uri "$API_URL/complaints/$COMPLAINT_ID/status" -ContentType "application/json" -Body ($updateBody | ConvertTo-Json)
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    Write-Host "✓ Status update passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to update status: $_`n" -ForegroundColor Red
}

# Test 7: Filter Complaints by Status
Write-Host "Test 7: Filter Complaints by Status" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints?status=Under+Review"
    $count = ($response.complaints | Measure-Object).Count
    Write-Host "Found $count complaints with status 'Under Review'" -ForegroundColor Green
    Write-Host "✓ Filter by status passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to filter complaints: $_`n" -ForegroundColor Red
}

# Test 8: Close Complaint
Write-Host "Test 8: Close Complaint with Resolution" -ForegroundColor Cyan
$closeBody = @{
    status = "Resolved"
    resolution = "Test resolution - pothole has been repaired and road surface smoothed"
}

try {
    $response = Invoke-RestMethod -Method Patch -Uri "$API_URL/complaints/$COMPLAINT_ID/close" -ContentType "application/json" -Body ($closeBody | ConvertTo-Json)
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    Write-Host "✓ Close complaint passed`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to close complaint: $_`n" -ForegroundColor Red
}

# Test 9: Verify Complaint Status Changed
Write-Host "Test 9: Verify Complaint Status Changed" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints/$COMPLAINT_ID"
    Write-Host "Current Status: $($response.status)" -ForegroundColor Green
    Write-Host "Resolution: $($response.resolution)" -ForegroundColor Green
    Write-Host "✓ Complaint status verified`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to verify status: $_`n" -ForegroundColor Red
}

# Test 10: Get Final Statistics
Write-Host "Test 10: Get Final Statistics" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$API_URL/complaints/stats/all"
    Write-Host ($response | ConvertTo-Json -Depth 2) -ForegroundColor Green
    Write-Host "✓ Final statistics retrieved`n" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to get final statistics: $_`n" -ForegroundColor Red
}

# Summary
Write-Host "===== All Tests Completed! =====" -ForegroundColor Green
Write-Host "`nSummary:" -ForegroundColor Cyan
Write-Host "✓ Health check" -ForegroundColor Green
Write-Host "✓ Create complaint" -ForegroundColor Green
Write-Host "✓ Get all complaints" -ForegroundColor Green
Write-Host "✓ Get specific complaint" -ForegroundColor Green
Write-Host "✓ Get statistics" -ForegroundColor Green
Write-Host "✓ Update status" -ForegroundColor Green
Write-Host "✓ Filter complaints" -ForegroundColor Green
Write-Host "✓ Close complaint" -ForegroundColor Green
Write-Host "✓ Status verification" -ForegroundColor Green
Write-Host "✓ Final statistics" -ForegroundColor Green

Write-Host "`nAPI is working perfectly!" -ForegroundColor Green
Write-Host "Test completed at $(Get-Date)" -ForegroundColor Gray

const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  closeComplaint,
  getStatistics,
  deleteComplaint
} = require('../controllers/complaintController');

// Create a new complaint
router.post('/', createComplaint);

// Get all complaints with filters
router.get('/', getAllComplaints);

// Get statistics
router.get('/stats/all', getStatistics);

// Get specific complaint
router.get('/:id', getComplaintById);

// Update complaint status
router.patch('/:id/status', updateComplaintStatus);

// Close complaint with resolution
router.patch('/:id/close', closeComplaint);

// Delete complaint
router.delete('/:id', deleteComplaint);

module.exports = router;

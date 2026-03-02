const Complaint = require('../models/Complaint');

// Create a new complaint
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category, location, reporter, images, priority } = req.body;

    // Validation
    if (!title || !description || !category || !location || !reporter) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const complaint = new Complaint({
      title,
      description,
      category,
      location,
      reporter,
      images: images || [],
      priority: priority || 'Medium',
      status: 'Registered'
    });

    await complaint.save();

    res.status(201).json({
      message: 'Complaint registered successfully',
      complaint: complaint
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating complaint', message: error.message });
  }
};

// Get all complaints
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, category, page = 1, limit = 10 } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip((pageNum - 1) * limitNum);

    const total = await Complaint.countDocuments(filter);

    res.json({
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
      complaints
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching complaints', message: error.message });
  }
};

// Get complaint by ID
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.id });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching complaint', message: error.message });
  }
};

// Update complaint status
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks, assignedTo } = req.body;

    const complaint = await Complaint.findOne({ complaintId: id });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    // Update status
    if (status) {
      complaint.status = status;
      if (remarks) {
        complaint.statusHistory[complaint.statusHistory.length - 1].remarks = remarks;
      }
    }

    // Assign to staff
    if (assignedTo) {
      complaint.assignedTo = assignedTo;
    }

    await complaint.save();

    res.json({
      message: 'Complaint status updated successfully',
      complaint
    });
  } catch (error) {
    res.status(500).json({ error: 'Error updating complaint', message: error.message });
  }
};

// Close complaint with resolution
exports.closeComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { resolution, status = 'Resolved' } = req.body;

    const complaint = await Complaint.findOne({ complaintId: id });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    complaint.status = status;
    complaint.resolution = resolution;
    complaint.statusHistory.push({
      status: status,
      updatedAt: new Date(),
      remarks: resolution
    });

    await complaint.save();

    res.json({
      message: 'Complaint closed successfully',
      complaint
    });
  } catch (error) {
    res.status(500).json({ error: 'Error closing complaint', message: error.message });
  }
};

// Get complaint statistics
exports.getStatistics = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const statusBreakdown = await Complaint.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const categoryBreakdown = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityBreakdown = await Complaint.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      totalComplaints,
      statusBreakdown,
      categoryBreakdown,
      priorityBreakdown
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching statistics', message: error.message });
  }
};

// Delete complaint
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndDelete({ complaintId: req.params.id });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting complaint', message: error.message });
  }
};

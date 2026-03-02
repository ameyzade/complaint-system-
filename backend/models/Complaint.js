const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      default: uuidv4,
      unique: true,
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please provide a title for the complaint'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Pothole',
        'Garbage',
        'Street Light',
        'Water Leakage',
        'Road Damage',
        'Illegal Dumping',
        'Stray Animals',
        'Drainage Problem',
        'Noise Pollution',
        'Other'
      ]
    },
    location: {
      address: {
        type: String,
        required: true,
        trim: true
      },
      latitude: {
        type: Number,
        required: false
      },
      longitude: {
        type: Number,
        required: false
      }
    },
    status: {
      type: String,
      enum: [
        'Registered',
        'Under Review',
        'Assigned',
        'In Progress',
        'Resolved',
        'Closed',
        'Rejected'
      ],
      default: 'Registered'
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium'
    },
    reporter: {
      name: {
        type: String,
        required: true,
        trim: true
      },
      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
      },
      phone: {
        type: String,
        required: false
      }
    },
    images: {
      type: [String],
      default: []
    },
    statusHistory: [
      {
        status: String,
        updatedAt: {
          type: Date,
          default: Date.now
        },
        remarks: String
      }
    ],
    assignedTo: {
      type: String,
      default: null
    },
    resolution: {
      type: String,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Middleware to update statusHistory when status changes
complaintSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    this.statusHistory.push({
      status: this.status,
      updatedAt: new Date()
    });
  }
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);

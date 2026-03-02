// notification-service.js - Future Implementation Template
// This file shows how to add email notifications when complaint status changes

const nodemailer = require('nodemailer');

// Email Configuration (add to .env)
// SMTP_HOST=smtp.gmail.com
// SMTP_PORT=587
// SMTP_USER=your-email@gmail.com
// SMTP_PASS=your-app-password
// SENDER_EMAIL=noreply@citycomplaint.com

class NotificationService {
  constructor() {
    this.transporter = null;
    this.initializeMailer();
  }

  /**
   * Initialize email transporter
   */
  initializeMailer() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  /**
   * Send complaint registration confirmation
   */
  async sendRegistrationConfirmation(reporter, complaintId, complaintTitle) {
    const emailTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f8fafc; }
          .complaint-id { background-color: #dbeafe; padding: 15px; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🏙️ Complaint Registered</h1>
          </div>
          <div class="content">
            <p>Hi ${reporter.name},</p>
            <p>Thank you for reporting "${complaintTitle}". Your complaint has been successfully registered in our system.</p>
            <div class="complaint-id">
              <strong>Your Complaint ID:</strong><br/>${complaintId}
              <p style="font-size: 12px; margin: 10px 0 0 0;">Please save this ID to track your complaint status.</p>
            </div>
            <h3>What happens next?</h3>
            <ul>
              <li>Our team will review your complaint within 24 hours</li>
              <li>Once verified, it will be assigned to the relevant department</li>
              <li>You'll receive email updates as the status changes</li>
              <li>Track your complaint anytime using your Complaint ID</li>
            </ul>
            <p><strong>You can track your complaint here:</strong><br/>
            <a href="http://yourdomain.com/track?id=${complaintId}">View Complaint Status</a></p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: reporter.email,
        subject: `✓ Complaint Registered: ${complaintTitle}`,
        html: emailTemplate
      });
      console.log(`Confirmation email sent to ${reporter.email}`);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }

  /**
   * Send status update notification
   */
  async sendStatusUpdate(reporter, complaintId, complaintTitle, newStatus, remarks) {
    const statusMessages = {
      'Under Review': 'We are currently reviewing your complaint to determine the urgency and department responsible.',
      'Assigned': 'Your complaint has been assigned to the relevant department for action.',
      'In Progress': 'Work has begun to address your complaint. Our team is taking action.',
      'Resolved': 'Your complaint has been resolved!',
      'Closed': 'Your complaint case has been closed.',
      'Rejected': 'After review, we were unable to proceed with your complaint. Please contact us for details.'
    };

    const emailTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
          .status-box { 
            padding: 20px; 
            border-radius: 5px; 
            margin: 20px 0;
            background-color: #d1fae5;
            border-left: 4px solid #10b981;
          }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📢 Complaint Status Update</h1>
          </div>
          <div class="status-box">
            <h2 style="color: #10b981; margin-top: 0;">Status: ${newStatus}</h2>
            <p><strong>Title:</strong> ${complaintTitle}</p>
            <p><strong>Complaint ID:</strong> ${complaintId}</p>
          </div>
          <div style="padding: 20px; background-color: #f8fafc;">
            <h3>What's happening:</h3>
            <p>${statusMessages[newStatus] || 'Thank you for your patience.'}</p>
            ${remarks ? `<p><strong>Details:</strong> ${remarks}</p>` : ''}
            <p><a href="http://yourdomain.com/track?id=${complaintId}">View Full Details</a></p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: reporter.email,
        subject: `📢 Status Update: ${complaintTitle}`,
        html: emailTemplate
      });
      console.log(`Status update email sent to ${reporter.email}`);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }

  /**
   * Send resolution notification
   */
  async sendResolutionNotification(reporter, complaintId, complaintTitle, resolution) {
    const emailTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #10b981; color: white; padding: 20px; text-align: center; }
          .resolution-box { 
            padding: 20px; 
            border-radius: 5px; 
            margin: 20px 0;
            background-color: #d1fae5;
            border-left: 4px solid #10b981;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✓ Your Complaint Has Been Resolved!</h1>
          </div>
          <div class="resolution-box">
            <p>We're happy to inform you that your complaint has been successfully resolved.</p>
            <p><strong>Title:</strong> ${complaintTitle}</p>
            <p><strong>Complaint ID:</strong> ${complaintId}</p>
            <h3 style="margin-top: 20px;">Resolution Details:</h3>
            <p>${resolution}</p>
          </div>
          <div style="padding: 20px; background-color: #f8fafc; text-align: center;">
            <p>Thank you for reporting this issue and helping us make our city better!</p>
            <p><a href="http://yourdomain.com/feedback?id=${complaintId}" 
                   style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">
                Share Feedback
            </a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: reporter.email,
        subject: `✓ Resolved: ${complaintTitle}`,
        html: emailTemplate
      });
      console.log(`Resolution email sent to ${reporter.email}`);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }

  /**
   * Send SMS notification (optional - requires Twilio or similar)
   */
  async sendSMSNotification(phoneNumber, message) {
    // Implementation for SMS notifications
    // Requires: npm install twilio
    // Add: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER to .env
    console.log(`SMS would be sent to ${phoneNumber}: ${message}`);
  }

  /**
   * Send in-app notification
   */
  async sendInAppNotification(complaintId, userId, message) {
    // Implementation for in-app notifications stored in database
    console.log(`In-app notification for ${userId}: ${message}`);
  }
}

// Usage Examples:
// =============

// In complaintController.js, after creating a complaint:
// const notificationService = new NotificationService();
// await notificationService.sendRegistrationConfirmation(
//   complaint.reporter,
//   complaint.complaintId,
//   complaint.title
// );

// When updating status:
// await notificationService.sendStatusUpdate(
//   complaint.reporter,
//   complaint.complaintId,
//   complaint.title,
//   newStatus,
//   remarks
// );

// When closing complaint:
// await notificationService.sendResolutionNotification(
//   complaint.reporter,
//   complaint.complaintId,
//   complaint.title,
//   resolution
// );

module.exports = NotificationService;

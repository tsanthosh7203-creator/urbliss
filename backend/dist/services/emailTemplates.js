"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateBookingReceivedEmail = exports.generateBookingApprovalEmail = void 0;
const generateBookingApprovalEmail = (guestName, propertyName, dates, bookingId) => {
    return `
    <div style="background-color: #111111; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px 20px; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      
      <!-- Header -->
      <div style="text-align: center; border-bottom: 1px solid #C5A059; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #C5A059; font-size: 28px; font-weight: 300; letter-spacing: 4px; margin: 0; text-transform: uppercase;">U R B A N B L I S S</h1>
        <p style="color: #888888; font-size: 11px; letter-spacing: 2px; margin-top: 5px; text-transform: uppercase;">Premium Home Rentals</p>
      </div>

      <!-- Main Message -->
      <div style="text-align: center; margin-bottom: 30px;">
        <h2 style="color: #ffffff; font-size: 24px; font-weight: normal; margin-bottom: 15px;">Your Booking is Approved!</h2>
        <p style="color: #cccccc; font-size: 15px; margin-bottom: 10px;">
          Hello ${guestName},
        </p>
        <p style="color: #cccccc; font-size: 15px;">
          Great news! Your reservation for <strong>${propertyName}</strong> has been successfully approved by the host. We are thrilled to host you!
        </p>
      </div>

      <!-- Booking Details Box -->
      <div style="border: 1px solid #333333; background-color: #1a1a1a; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
        <h3 style="color: #C5A059; font-size: 14px; letter-spacing: 2px; margin-top: 0; margin-bottom: 20px; text-transform: uppercase;">Booking Details</h3>
        
        <p style="margin: 0 0 10px 0; font-size: 15px;">
          <strong style="color: #ffffff;">Booking ID:</strong> <span style="color: #aaaaaa;">${bookingId}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 15px;">
          <strong style="color: #ffffff;">Property:</strong> <span style="color: #aaaaaa;">${propertyName}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 15px;">
          <strong style="color: #ffffff;">Dates:</strong> <span style="color: #aaaaaa;">${dates}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 15px;">
          <strong style="color: #ffffff;">Status:</strong> <span style="color: #C5A059;">Approved</span>
        </p>
      </div>

      <!-- Footer -->
      <div style="border-top: 1px solid #333333; padding-top: 20px; text-align: center;">
        <p style="color: #777777; font-size: 12px; margin: 0 0 5px 0;">&copy; ${new Date().getFullYear()} UrbanBliss Rentals. All rights reserved.</p>
        <p style="color: #777777; font-size: 12px; margin: 0;">Need help? Reply to this email or visit our website.</p>
      </div>

    </div>
  `;
};
exports.generateBookingApprovalEmail = generateBookingApprovalEmail;
const generateBookingReceivedEmail = (guestName, propertyName) => {
    return `
    <div style="background-color: #111111; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px 20px; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      
      <!-- Header -->
      <div style="text-align: center; border-bottom: 1px solid #C5A059; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #C5A059; font-size: 28px; font-weight: 300; letter-spacing: 4px; margin: 0; text-transform: uppercase;">U R B A N B L I S S</h1>
        <p style="color: #888888; font-size: 11px; letter-spacing: 2px; margin-top: 5px; text-transform: uppercase;">Premium Home Rentals</p>
      </div>

      <!-- Main Message -->
      <div style="text-align: center; margin-bottom: 30px;">
        <h2 style="color: #ffffff; font-size: 24px; font-weight: normal; margin-bottom: 15px;">Request Received</h2>
        <p style="color: #cccccc; font-size: 15px; margin-bottom: 10px;">
          Hello ${guestName},
        </p>
        <p style="color: #cccccc; font-size: 15px;">
          Thank you for your booking request for <strong>${propertyName}</strong>!
        </p>
        <p style="color: #cccccc; font-size: 15px;">
          We have received your enquiry and our host is currently reviewing it. You will receive another email once your request is approved.
        </p>
      </div>

      <!-- Footer -->
      <div style="border-top: 1px solid #333333; padding-top: 20px; text-align: center;">
        <p style="color: #777777; font-size: 12px; margin: 0 0 5px 0;">&copy; ${new Date().getFullYear()} UrbanBliss Rentals. All rights reserved.</p>
      </div>

    </div>
  `;
};
exports.generateBookingReceivedEmail = generateBookingReceivedEmail;

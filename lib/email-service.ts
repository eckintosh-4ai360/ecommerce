import {
  generateOrderConfirmationEmail,
  generateWelcomeEmail,
  generatePasswordResetEmail,
  generateShipmentNotificationEmail,
} from './email-templates';

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

/**
 * Email Service - Handles sending emails for various events
 * In production, integrate with a service like SendGrid, AWS SES, or Resend
 */
export class EmailService {
  /**
   * Send order confirmation email
   */
  static async sendOrderConfirmationEmail(
    recipientEmail: string,
    recipientName: string,
    orderId: string,
    orderData: {
      items: Array<{ name: string; quantity: number; price: number }>;
      total: number;
      shippingAddress: {
        firstName: string;
        lastName: string;
        street: string;
        city: string;
        region: string;
        postalCode: string;
        country: string;
      };
    }
  ): Promise<boolean> {
    try {
      const html = generateOrderConfirmationEmail({
        recipientName,
        recipientEmail,
        orderId,
        orderDate: new Date().toLocaleDateString(),
        totalAmount: orderData.total,
        items: orderData.items,
        shippingAddress: orderData.shippingAddress,
      });

      await this.sendEmail({
        to: recipientEmail,
        subject: `Order Confirmation - ${orderId}`,
        html,
      });

      return true;
    } catch (error) {
      console.error('Failed to send order confirmation email:', error);
      return false;
    }
  }

  /**
   * Send welcome email
   */
  static async sendWelcomeEmail(
    recipientEmail: string,
    recipientName: string,
    activationLink: string
  ): Promise<boolean> {
    try {
      const html = generateWelcomeEmail({
        recipientName: recipientName,
        recipientEmail,
        userName: recipientName,
        activationLink,
      });

      await this.sendEmail({
        to: recipientEmail,
        subject: 'Welcome to Eckintosh!',
        html,
      });

      return true;
    } catch (error) {
      console.error('Failed to send welcome email:', error);
      return false;
    }
  }

  /**
   * Send password reset email
   */
  static async sendPasswordResetEmail(
    recipientEmail: string,
    recipientName: string,
    resetLink: string,
    expirationTime: string = '24 hours'
  ): Promise<boolean> {
    try {
      const html = generatePasswordResetEmail({
        recipientName,
        recipientEmail,
        resetLink,
        expirationTime,
      });

      await this.sendEmail({
        to: recipientEmail,
        subject: 'Password Reset Request - Eckintosh',
        html,
      });

      return true;
    } catch (error) {
      console.error('Failed to send password reset email:', error);
      return false;
    }
  }

  /**
   * Send shipment notification email
   */
  static async sendShipmentNotificationEmail(
    recipientEmail: string,
    recipientName: string,
    orderId: string,
    trackingNumber?: string
  ): Promise<boolean> {
    try {
      const html = generateShipmentNotificationEmail({
        recipientName,
        recipientEmail,
        orderId,
        orderDate: new Date().toLocaleDateString(),
        totalAmount: 0,
        items: [],
        shippingAddress: {
          firstName: '',
          lastName: '',
          street: '',
          city: '',
          region: '',
          postalCode: '',
          country: '',
        },
        trackingNumber,
      });

      await this.sendEmail({
        to: recipientEmail,
        subject: `Your Order ${orderId} Has Been Shipped!`,
        html,
      });

      return true;
    } catch (error) {
      console.error('Failed to send shipment notification email:', error);
      return false;
    }
  }

  /**
   * Generic email sending method
   * Replace with actual email service provider in production
   */
  private static async sendEmail(payload: EmailPayload): Promise<void> {
    // This is a mock implementation. In production, integrate with:
    // - SendGrid (recommended for scale)
    // - AWS SES
    // - Resend (Vercel's email service)
    // - Nodemailer

    try {
      // Mock implementation - logs to console
      if (process.env.NODE_ENV === 'development') {
        console.log('📧 Email would be sent:');
        console.log(`To: ${payload.to}`);
        console.log(`Subject: ${payload.subject}`);
      }

      // Uncomment to use with actual email service:
      /*
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }
      */
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }
}

/**
 * Helper function to generate email sending code snippets
 */
export function getEmailServiceIntegrationGuide(): string {
  return `
# Email Service Integration Guide

## Setup Instructions

### Option 1: Resend (Recommended for Vercel)

1. Install Resend:
   \`npm install resend\`

2. Add RESEND_API_KEY to your environment variables

3. Update /lib/email-service.ts sendEmail method:

\`\`\`typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

private static async sendEmail(payload: EmailPayload): Promise<void> {
  const response = await resend.emails.send({
    from: 'orders@Eckintosh.com',
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });
  
  if (response.error) {
    throw new Error(response.error.message);
  }
}
\`\`\`

### Option 2: SendGrid

1. Install SendGrid:
   \`npm install @sendgrid/mail\`

2. Add SENDGRID_API_KEY to your environment variables

3. Update sendEmail method:

\`\`\`typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

private static async sendEmail(payload: EmailPayload): Promise<void> {
  await sgMail.send({
    to: payload.to,
    from: 'orders@Eckintosh.com',
    subject: payload.subject,
    html: payload.html,
  });
}
\`\`\`

### Option 3: AWS SES

1. Install AWS SDK:
   \`npm install @aws-sdk/client-ses\`

2. Configure AWS credentials in environment

3. Update sendEmail method accordingly

## Usage Examples

\`\`\`typescript
// Send order confirmation
await EmailService.sendOrderConfirmationEmail(
  'customer@example.com',
  'John Doe',
  'ORD-123456',
  {
    items: [{ name: 'Product', quantity: 1, price: 29.99 }],
    total: 29.99,
    shippingAddress: { /* ... */ }
  }
);

// Send welcome email
await EmailService.sendWelcomeEmail(
  'newuser@example.com',
  'Jane Doe',
  'https://Eckintosh.com/verify?token=xxx'
);

// Send password reset
await EmailService.sendPasswordResetEmail(
  'user@example.com',
  'John Doe',
  'https://Eckintosh.com/reset-password?token=xxx',
  '24 hours'
);

// Send shipment notification
await EmailService.sendShipmentNotificationEmail(
  'customer@example.com',
  'John Doe',
  'ORD-123456',
  'FDX-GH-ABC123456'
);
\`\`\`
`;
}

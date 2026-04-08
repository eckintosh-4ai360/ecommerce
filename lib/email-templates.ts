// Email template functions for order confirmation and notifications

interface EmailContext {
  recipientName: string;
  recipientEmail: string;
  [key: string]: any;
}

interface OrderEmailContext extends EmailContext {
  orderId: string;
  orderDate: string;
  totalAmount: number;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  shippingAddress: {
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  trackingNumber?: string;
}

interface WelcomeEmailContext extends EmailContext {
  userName: string;
  activationLink: string;
}

interface PasswordResetContext extends EmailContext {
  resetLink: string;
  expirationTime: string;
}

/**
 * Order Confirmation Email Template
 */
export function generateOrderConfirmationEmail(context: OrderEmailContext): string {
  const itemsHtml = context.items
    .map(
      (item) =>
        `<tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
        <p style="margin: 0; color: #1f2937; font-weight: 500;">${item.name}</p>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center; color: #6b7280;">
        ${item.quantity}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #1f2937; font-weight: 500;">
        ₵${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }
    .header {
      background: linear-gradient(135deg, #0F172A 0%, #6366F1 100%);
      color: white;
      padding: 32px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .content {
      padding: 32px;
    }
    .section {
      margin-bottom: 24px;
    }
    .section h2 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 16px;
      color: #0F172A;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .items-table th {
      padding: 12px;
      text-align: left;
      border-bottom: 2px solid #e5e7eb;
      font-weight: 600;
      color: #6b7280;
      font-size: 12px;
      text-transform: uppercase;
    }
    .totals {
      background: #f9fafb;
      padding: 16px;
      border-radius: 6px;
      margin-top: 24px;
    }
    .total-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 14px;
    }
    .total-row.grand-total {
      border-top: 1px solid #e5e7eb;
      padding-top: 8px;
      margin-top: 8px;
      font-weight: 600;
      color: #0F172A;
      font-size: 18px;
    }
    .address-box {
      background: #f3f4f6;
      padding: 16px;
      border-radius: 6px;
      margin-bottom: 16px;
    }
    .address-box p {
      margin: 4px 0;
      font-size: 14px;
    }
    .cta-button {
      display: inline-block;
      background: #6366F1;
      color: white;
      padding: 12px 24px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      margin-top: 16px;
    }
    .footer {
      background: #f9fafb;
      padding: 24px;
      text-align: center;
      border-radius: 0 0 8px 8px;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">Order Confirmed!</h1>
      <p style="margin: 8px 0 0 0; opacity: 0.9;">Thank you for your purchase</p>
    </div>

    <div class="content">
      <p>Hi ${context.recipientName},</p>

      <p>Your order has been received and is being processed. Below is a summary of your purchase:</p>

      <div class="section">
        <div class="address-box" style="margin-bottom: 16px;">
          <strong>Order Number:</strong> ${context.orderId}
        </div>
        <div class="address-box">
          <strong>Order Date:</strong> ${context.orderDate}
        </div>
      </div>

      <div class="section">
        <h2>Order Items</h2>
        <table class="items-table">
          <thead>
            <tr>
              <th>Product</th>
              <th style="text-align: center;">Qty</th>
              <th style="text-align: right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <div class="totals">
        <div class="total-row">
          <span>Subtotal:</span>
          <span>₵${(context.totalAmount * 0.87).toFixed(2)}</span>
        </div>
        <div class="total-row">
          <span>Tax (15%):</span>
          <span>₵${(context.totalAmount * 0.13).toFixed(2)}</span>
        </div>
        <div class="total-row grand-total">
          <span>Total:</span>
          <span>₵${context.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div class="section">
        <h2>Shipping Address</h2>
        <div class="address-box">
          <p><strong>${context.shippingAddress.firstName} ${context.shippingAddress.lastName}</strong></p>
          <p>${context.shippingAddress.street}</p>
          <p>${context.shippingAddress.city}, ${context.shippingAddress.region} ${context.shippingAddress.postalCode}</p>
          <p>${context.shippingAddress.country}</p>
        </div>
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="https://Eckintosh.com/orders/${context.orderId}" class="cta-button">Track Your Order</a>
      </div>

      <p style="margin-top: 24px; font-size: 14px; color: #6b7280;">
        If you have any questions, please don't hesitate to contact our support team.
      </p>
    </div>

    <div class="footer">
      <p style="margin: 0;">Eckintosh © 2026. All rights reserved.</p>
      <p style="margin: 8px 0 0 0;">123 Main Street, Accra, Ghana | support@Eckintosh.com | +233 50 000 0000</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Welcome Email Template
 */
export function generateWelcomeEmail(context: WelcomeEmailContext): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }
    .header {
      background: linear-gradient(135deg, #0F172A 0%, #6366F1 100%);
      color: white;
      padding: 32px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .content {
      padding: 32px;
    }
    .cta-button {
      display: inline-block;
      background: #6366F1;
      color: white;
      padding: 12px 32px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      margin-top: 24px;
    }
    .footer {
      background: #f9fafb;
      padding: 24px;
      text-align: center;
      border-radius: 0 0 8px 8px;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">Welcome to Eckintosh!</h1>
    </div>

    <div class="content">
      <p>Hi ${context.userName},</p>

      <p>Welcome to Eckintosh! We're thrilled to have you join our community. Get ready to discover amazing products at great prices.</p>

      <p>To complete your account setup and start shopping, please verify your email address by clicking the button below:</p>

      <div style="text-align: center;">
        <a href="${context.activationLink}" class="cta-button">Verify Email Address</a>
      </div>

      <p>This link will expire in 24 hours.</p>

      <p>If you did not create this account, please ignore this email.</p>

      <p>Happy shopping!</p>
    </div>

    <div class="footer">
      <p style="margin: 0;">Eckintosh © 2026. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Password Reset Email Template
 */
export function generatePasswordResetEmail(context: PasswordResetContext): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }
    .header {
      background: linear-gradient(135deg, #0F172A 0%, #6366F1 100%);
      color: white;
      padding: 32px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .content {
      padding: 32px;
    }
    .warning-box {
      background: #fef3c7;
      border: 1px solid #fcd34d;
      padding: 16px;
      border-radius: 6px;
      margin: 24px 0;
    }
    .cta-button {
      display: inline-block;
      background: #6366F1;
      color: white;
      padding: 12px 32px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      margin-top: 24px;
    }
    .footer {
      background: #f9fafb;
      padding: 24px;
      text-align: center;
      border-radius: 0 0 8px 8px;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">Reset Your Password</h1>
    </div>

    <div class="content">
      <p>Hi ${context.recipientName},</p>

      <p>We received a request to reset the password for your Eckintosh account. If you didn't make this request, you can ignore this email.</p>

      <p>To reset your password, click the button below:</p>

      <div style="text-align: center;">
        <a href="${context.resetLink}" class="cta-button">Reset Password</a>
      </div>

      <div class="warning-box">
        <strong>Security Note:</strong> This link will expire in ${context.expirationTime}. Never share this link with anyone.
      </div>

      <p>If you don't reset your password, your account will remain secure and you can ignore this email.</p>

      <p>Thanks,<br>The Eckintosh Team</p>
    </div>

    <div class="footer">
      <p style="margin: 0;">Eckintosh © 2026. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Shipment Notification Email Template
 */
export function generateShipmentNotificationEmail(context: OrderEmailContext): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }
    .header {
      background: linear-gradient(135deg, #0F172A 0%, #6366F1 100%);
      color: white;
      padding: 32px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .content {
      padding: 32px;
    }
    .tracking-box {
      background: #ecfdf5;
      border: 2px solid #6ee7b7;
      padding: 20px;
      border-radius: 6px;
      text-align: center;
      margin: 24px 0;
    }
    .cta-button {
      display: inline-block;
      background: #6366F1;
      color: white;
      padding: 12px 32px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      margin-top: 24px;
    }
    .footer {
      background: #f9fafb;
      padding: 24px;
      text-align: center;
      border-radius: 0 0 8px 8px;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">Your Package is On the Way!</h1>
    </div>

    <div class="content">
      <p>Hi ${context.recipientName},</p>

      <p>Great news! Your order has been shipped and is on its way to you.</p>

      <p><strong>Order Number:</strong> ${context.orderId}</p>

      ${
        context.trackingNumber
          ? `
      <div class="tracking-box">
        <p style="margin: 0; color: #059669; font-size: 12px; text-transform: uppercase;">Tracking Number</p>
        <p style="margin: 8px 0 0 0; font-size: 24px; font-weight: 600; color: #047857; font-family: monospace;">${context.trackingNumber}</p>
      </div>
      `
          : ''
      }

      <div style="text-align: center;">
        <a href="https://Eckintosh.com/orders/${context.orderId}" class="cta-button">Track Your Package</a>
      </div>

      <p>Your order should arrive in 5-7 business days. You can track your shipment status at any time using the link above.</p>

      <p>Thanks for shopping with Eckintosh!</p>
    </div>

    <div class="footer">
      <p style="margin: 0;">Eckintosh © 2026. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
}

# Email Configuration Guide - Glory Gas & Accessories

## Overview
Order notifications are automatically sent to **orders@glorygas.co.za** when customers place orders through the website.

## Current Status
✅ Email service configured and integrated
✅ Sends emails to orders@glorygas.co.za on every order
✅ Sends confirmation emails to customers
⚠️ SMTP credentials not configured (emails are logged but not sent)

## Email Types

### 1. Order Notification (to orders@glorygas.co.za)
Sent when: Customer places an order
Contains:
- Order ID
- Customer details (name, email, phone)
- Delivery address
- Order items with quantities and prices
- Total amount
- Payment method (Cash/Card/Bank Transfer)
- Payment status

### 2. Customer Confirmation
Sent when: Customer places an order
Sent to: Customer's email address
Contains:
- Order confirmation
- Order number
- Payment method details
- Order summary
- Contact information

## Bank Transfer Details (Shown to Customers)
When customers select "Bank Transfer" payment:
- Bank: First National Bank (FNB)
- Account Name: Glory Gas & Accessories
- Account Number: 62847195302
- Branch Code: 250655
- Account Type: Business Cheque

## Setting Up Email Delivery

### Option 1: Gmail SMTP (Recommended for Testing)
1. Create a Gmail account or use existing business email
2. Enable 2-factor authentication
3. Generate an "App Password" in Google Account settings
4. Update `/app/backend/.env`:
```
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
FROM_EMAIL="noreply@glorygas.co.za"
```

### Option 2: Business Email Service
Use your hosting provider's SMTP settings:
```
SMTP_HOST="mail.yourhost.com"
SMTP_PORT="587"
SMTP_USER="orders@glorygas.co.za"
SMTP_PASSWORD="your-password"
FROM_EMAIL="noreply@glorygas.co.za"
```

### Option 3: Email Service (SendGrid, Mailgun, AWS SES)
Sign up for a service and use their SMTP credentials.

## Testing Email
Once SMTP is configured:
1. Restart backend: `sudo supervisorctl restart backend`
2. Place a test order on the website
3. Check orders@glorygas.co.za inbox

## Without SMTP Configuration
Currently, emails are:
- ✅ Generated with proper HTML content
- ✅ Logged in backend logs (`/var/log/supervisor/backend.out.log`)
- ❌ Not actually delivered (SMTP not configured)

This ensures order processing works immediately, and actual email delivery can be enabled when ready.

## Log Location
Email attempts are logged at: `/var/log/supervisor/backend.out.log`
Look for: "Order notification email sent" or "Email notification (SMTP not configured)"

## Production Recommendation
For production, use a dedicated email service like:
- SendGrid (99% deliverability, good free tier)
- AWS SES (cheap, reliable)
- Mailgun (easy setup)
- Your business email provider

This ensures reliable delivery and avoids spam folder issues.

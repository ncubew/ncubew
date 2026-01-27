import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
import os
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.smtp_host = os.environ.get('SMTP_HOST', 'smtp.gmail.com')
        self.smtp_port = int(os.environ.get('SMTP_PORT', '587'))
        self.smtp_user = os.environ.get('SMTP_USER', '')
        self.smtp_password = os.environ.get('SMTP_PASSWORD', '')
        self.from_email = os.environ.get('FROM_EMAIL', 'noreply@glorygas.co.za')
        self.orders_email = 'orders@glorygas.co.za'

    def send_order_notification(self, order_data):
        """Send order notification email to orders@glorygas.co.za"""
        try:
            subject = f"New Order #{order_data.get('id', 'N/A')[:8]} - Glory Gas"
            
            # Build email content
            html_content = self._build_order_email_html(order_data)
            
            msg = MIMEMultipart('alternative')
            msg['Subject'] = subject
            msg['From'] = self.from_email
            msg['To'] = self.orders_email
            
            html_part = MIMEText(html_content, 'html')
            msg.attach(html_part)
            
            # Send email
            if self.smtp_user and self.smtp_password:
                with smtplib.SMTP(self.smtp_host, self.smtp_port) as server:
                    server.starttls()
                    server.login(self.smtp_user, self.smtp_password)
                    server.send_message(msg)
                logger.info(f"Order notification email sent for order {order_data.get('id')}")
                return True
            else:
                # Log email content if SMTP not configured
                logger.info(f"Email notification (SMTP not configured):")
                logger.info(f"To: {self.orders_email}")
                logger.info(f"Subject: {subject}")
                logger.info(f"Order: {order_data.get('id')}")
                return True
                
        except Exception as e:
            logger.error(f"Failed to send order notification email: {str(e)}")
            return False

    def send_customer_confirmation(self, customer_email, order_data):
        """Send order confirmation email to customer"""
        try:
            subject = f"Order Confirmation #{order_data.get('id', 'N/A')[:8]} - Glory Gas"
            
            html_content = self._build_customer_confirmation_html(order_data)
            
            msg = MIMEMultipart('alternative')
            msg['Subject'] = subject
            msg['From'] = self.from_email
            msg['To'] = customer_email
            
            html_part = MIMEText(html_content, 'html')
            msg.attach(html_part)
            
            if self.smtp_user and self.smtp_password:
                with smtplib.SMTP(self.smtp_host, self.smtp_port) as server:
                    server.starttls()
                    server.login(self.smtp_user, self.smtp_password)
                    server.send_message(msg)
                logger.info(f"Customer confirmation email sent to {customer_email}")
                return True
            else:
                logger.info(f"Customer confirmation email (SMTP not configured): {customer_email}")
                return True
                
        except Exception as e:
            logger.error(f"Failed to send customer confirmation email: {str(e)}")
            return False

    def _build_order_email_html(self, order_data):
        """Build HTML email for order notification"""
        items_html = ''
        for item in order_data.get('items', []):
            items_html += f"""
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">{item.get('product_id', 'N/A')}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">{item.get('quantity', 0)}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">R{item.get('price', 0):.2f}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">R{(item.get('price', 0) * item.get('quantity', 0)):.2f}</td>
            </tr>
            """
        
        delivery_address = order_data.get('delivery_address', {})
        payment_method = order_data.get('payment_method', 'Not specified')
        
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>New Order - Glory Gas</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #228B22; color: white; padding: 20px; text-align: center;">
                <h1 style="margin: 0;">New Order Received</h1>
                <p style="margin: 5px 0 0 0;">Glory Gas & Accessories</p>
            </div>
            
            <div style="background-color: #f9f9f9; padding: 20px; margin-top: 20px; border-radius: 5px;">
                <h2 style="color: #228B22; margin-top: 0;">Order Details</h2>
                <p><strong>Order ID:</strong> {order_data.get('id', 'N/A')}</p>
                <p><strong>Order Date:</strong> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
                <p><strong>Payment Method:</strong> {payment_method}</p>
                <p><strong>Payment Status:</strong> {order_data.get('payment_status', 'Pending')}</p>
            </div>
            
            <div style="margin-top: 20px;">
                <h3 style="color: #228B22;">Customer Information</h3>
                <p><strong>Name:</strong> {order_data.get('customer_name', 'N/A')}</p>
                <p><strong>Email:</strong> {order_data.get('customer_email', 'N/A')}</p>
                <p><strong>Phone:</strong> {order_data.get('customer_phone', 'N/A')}</p>
                
                <h3 style="color: #228B22; margin-top: 20px;">Delivery Address</h3>
                <p>
                    {delivery_address.get('street', 'N/A')}<br>
                    {delivery_address.get('city', 'N/A')}, {delivery_address.get('postal_code', '')}
                </p>
            </div>
            
            <div style="margin-top: 20px;">
                <h3 style="color: #228B22;">Order Items</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background-color: #228B22; color: white;">
                            <th style="padding: 10px; text-align: left;">Product</th>
                            <th style="padding: 10px; text-align: center;">Qty</th>
                            <th style="padding: 10px; text-align: right;">Price</th>
                            <th style="padding: 10px; text-align: right;">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items_html}
                    </tbody>
                    <tfoot>
                        <tr style="background-color: #f0f0f0; font-weight: bold;">
                            <td colspan="3" style="padding: 10px; text-align: right;">Total Amount:</td>
                            <td style="padding: 10px; text-align: right; color: #228B22; font-size: 1.2em;">R{order_data.get('total_amount', 0):.2f}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            
            <div style="margin-top: 30px; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
                <p style="margin: 0;"><strong>Action Required:</strong> Please process this order and contact the customer to confirm delivery.</p>
            </div>
            
            <div style="margin-top: 30px; text-align: center; color: #666; font-size: 0.9em;">
                <p>Glory Gas & Accessories</p>
                <p>2 Golf Club Terrace, Discovery, Roodepoort, Johannesburg</p>
                <p>Phone: +27 78 365 1028 | Email: orders@glorygas.co.za</p>
            </div>
        </body>
        </html>
        """

    def _build_customer_confirmation_html(self, order_data):
        """Build HTML email for customer confirmation"""
        items_html = ''
        for item in order_data.get('items', []):
            items_html += f"""
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">{item.get('product_id', 'N/A')}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">{item.get('quantity', 0)}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">R{(item.get('price', 0) * item.get('quantity', 0)):.2f}</td>
            </tr>
            """
        
        payment_method = order_data.get('payment_method', 'Not specified')
        
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Order Confirmation - Glory Gas</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #228B22; color: white; padding: 20px; text-align: center;">
                <h1 style="margin: 0;">Order Confirmed!</h1>
                <p style="margin: 5px 0 0 0;">Thank you for choosing Glory Gas</p>
            </div>
            
            <div style="padding: 20px;">
                <p>Dear {order_data.get('customer_name', 'Customer')},</p>
                <p>Thank you for your order! We have received it and will contact you shortly to confirm delivery.</p>
                
                <div style="background-color: #f9f9f9; padding: 15px; margin: 20px 0; border-radius: 5px;">
                    <p><strong>Order Number:</strong> {order_data.get('id', 'N/A')[:8]}</p>
                    <p><strong>Payment Method:</strong> {payment_method}</p>
                    <p><strong>Total Amount:</strong> R{order_data.get('total_amount', 0):.2f}</p>
                </div>
                
                <h3 style="color: #228B22;">Order Summary</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                    <thead>
                        <tr style="background-color: #228B22; color: white;">
                            <th style="padding: 10px; text-align: left;">Item</th>
                            <th style="padding: 10px; text-align: center;">Qty</th>
                            <th style="padding: 10px; text-align: right;">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items_html}
                    </tbody>
                </table>
                
                <p>We'll contact you soon to arrange delivery within our 10KM service area.</p>
                
                <p>If you have any questions, please contact us:</p>
                <ul>
                    <li>Phone: +27 78 365 1028</li>
                    <li>WhatsApp: +27 78 365 1028</li>
                    <li>Email: orders@glorygas.co.za</li>
                </ul>
            </div>
            
            <div style="margin-top: 30px; text-align: center; color: #666; font-size: 0.9em;">
                <p>Glory Gas & Accessories</p>
                <p>2 Golf Club Terrace, Discovery, Roodepoort, Johannesburg</p>
            </div>
        </body>
        </html>
        """

email_service = EmailService()

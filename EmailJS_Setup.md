# EmailJS Setup Guide for Color Pik Travel

This guide will help you set up EmailJS to send confirmation emails for your travel reservations.

## Step 1: Create an EmailJS Account

1. Go to [EmailJS website](https://www.emailjs.com/) and sign up for a free account
2. The free tier allows 200 emails per month, which should be sufficient for testing and small-scale use

## Step 2: Create an Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email account
5. Name your service (e.g., "color-pik-service")
6. Note down the **Service ID** for later use

## Step 3: Create an Email Template

1. In your EmailJS dashboard, go to "Email Templates"
2. Click "Create New Template"
3. Design your email template with the following variables:
   - `{{to_name}}` - Customer's full name
   - `{{from_name}}` - Your company name (Color Pik Travel)
   - `{{user_email}}` - Customer's email address
   - `{{destination}}` - Selected destination country
   - `{{price}}` - Price of the reservation
   - `{{message}}` - Confirmation message

4. Example template content:

```
Subject: Your Color Pik Travel Reservation Confirmation

Dear {{to_name}},

Thank you for choosing Color Pik Travel for your upcoming adventure!

We're excited to confirm your reservation to {{destination}} at {{price}}.

{{message}}

Our team will contact you shortly with more details about your trip.

If you have any questions, please don't hesitate to contact us.

Best regards,
The {{from_name}} Team
```

5. Save your template and note down the **Template ID**

## Step 4: Get Your User ID

1. In your EmailJS dashboard, go to "Account"
2. Find your **User ID** (also called Public Key)

## Step 5: Update the Code

Replace the placeholders in the `Reserve.jsx` file with your actual IDs:

```javascript
// Initialize EmailJS with your user ID
init("YOUR_USER_ID"); // Replace with your actual EmailJS User ID from Step 4

// In the submitForm function:
send(
  'YOUR_SERVICE_ID', // Replace with your EmailJS service ID from Step 2
  'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID from Step 3
  templateParams
)
```

## Testing

After setting up EmailJS and updating the code:

1. Run your application
2. Fill out the reservation form
3. Submit the form
4. Check the email address you entered for the confirmation email

If you encounter any issues, check the browser console for error messages and verify your EmailJS configuration.
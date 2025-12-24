# Google Sheets Form Integration Guide

## Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: "Grow on Trip - Booking Submissions"
4. Create these column headers in Row 1:
   - `Timestamp`
   - `Name`
   - `Email`
   - `Phone`
   - `Retreat`
   - `Niche`
   - `Message`
   - `Status`

## Step 2: Create Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Get form data
    var timestamp = new Date();
    var name = e.parameter.name;
    var email = e.parameter.email;
    var phone = e.parameter.phone;
    var retreat = e.parameter.retreat;
    var niche = e.parameter.niche;
    var message = e.parameter.message;
    var status = e.parameter.status || 'Payment Pending';
    
    // Add row to sheet
    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      retreat,
      niche,
      message,
      status
    ]);
    
    // Send email notification (optional)
    MailApp.sendEmail({
      to: "your-email@gmail.com", // Change this to your email
      subject: "New Retreat Booking: " + name,
      body: "New booking received!\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Retreat: " + retreat + "\n" +
            "Niche: " + niche + "\n" +
            "Message: " + message
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': 'Form submitted successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return doPost(e);
}
```

4. Click **Save** (💾 icon)
5. Name your project: "Booking Form Handler"

## Step 3: Deploy the Script

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Configure:
   - **Description**: Booking Form Handler
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. Click **Authorize access**
7. Choose your Google account
8. Click **Advanced** → **Go to [Project Name] (unsafe)**
9. Click **Allow**
10. **COPY THE WEB APP URL** - You'll need this!

## Step 4: Update Your Website

1. Open `script.js`
2. Find line 6:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
   ```
3. Replace with your URL:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ID/exec";
   ```

## Step 5: Test the Integration

1. Open your website
2. Fill out the booking form
3. Submit it
4. Check your Google Sheet - new row should appear
5. Check your email - notification should arrive

## Optional Enhancements

### Add Auto-Response Email

Add this function to send confirmation email to customer:

```javascript
// Add this to doPost function after sheet.appendRow():

MailApp.sendEmail({
  to: email,
  subject: "Booking Confirmation - Grow on Trip",
  body: "Hi " + name + ",\n\n" +
        "Thank you for booking with Grow on Trip!\n\n" +
        "We've received your booking for: " + retreat + "\n\n" +
        "We'll send you payment details shortly.\n\n" +
        "Contact us: +91 9201667130\n" +
        "Email: hello@growontrip.com\n\n" +
        "Looking forward to growing together!\n" +
        "Team Grow on Trip"
});
```

### Add Slack Notification

If you use Slack, add webhook integration:

```javascript
// Add at the end of doPost, before return:

var slackWebhook = "YOUR_SLACK_WEBHOOK_URL";
UrlFetchApp.fetch(slackWebhook, {
  method: 'post',
  contentType: 'application/json',
  payload: JSON.stringify({
    text: "🎉 New Booking!\n*Name:* " + name + "\n*Retreat:* " + retreat + "\n*Phone:* " + phone
  })
});
```

## Troubleshooting

### Issue: CORS Error
**Solution**: Make sure "Who has access" is set to "Anyone" in deployment settings

### Issue: Form Submits but No Row Appears
**Solution**: 
1. Check Apps Script execution logs: **Executions** tab in Apps Script
2. Verify column headers match exactly
3. Make sure sheet is the active sheet (first tab)

### Issue: Email Not Sending
**Solution**:
1. Change `your-email@gmail.com` to your actual email
2. First run might ask for Gmail permissions - grant them

## Security Note

This is a simple setup for getting started. For production:
- Add data validation
- Implement rate limiting
- Add reCAPTCHA to prevent spam
- Use environment variables for sensitive data

## Need Help?

If you encounter issues:
1. Check Apps Script execution logs
2. Test with Postman or similar tool
3. Verify the deployment URL is correct
4. Make sure your Google account has permissions

---

**That's it! Your form is now connected to Google Sheets.** 🎉

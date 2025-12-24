# Google Apps Script Setup for Your Google Sheet

## Your Google Sheet:
**Name**: Grow on Trip  
**URL**: https://docs.google.com/spreadsheets/d/108aiXnmvrbL4gwZAerqce57S8lilBjkMbXBFnXbfrBA/edit

## Step 1: Open Apps Script

1. Open your Google Sheet (link above)
2. Go to **Extensions** → **Apps Script**
3. Delete any existing code in the editor

## Step 2: Paste This Code

Copy and paste this EXACT code:

```javascript
function doPost(e) {
  try {
    // Get YOUR specific spreadsheet
    var sheet = SpreadsheetApp.openById('108aiXnmvrbL4gwZAerqce57S8lilBjkMbXBFnXbfrBA').getActiveSheet();
    
    // Get form data from POST request
    var timestamp = new Date();
    var name = e.parameter.name || '';
    var email = e.parameter.email || '';
    var phone = e.parameter.phone || '';
    var retreat = e.parameter.retreat || '';
    var niche = e.parameter.niche || '';
    var message = e.parameter.message || '';
    var status = e.parameter.status || 'Payment Pending';
    
    // Append data to sheet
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
    
    // Optional: Send email notification to yourself
    try {
      MailApp.sendEmail({
        to: "your-email@gmail.com", // CHANGE THIS TO YOUR EMAIL
        subject: "🎉 New Retreat Booking: " + name,
        body: "New booking received!\n\n" +
              "Name: " + name + "\n" +
              "Email: " + email + "\n" +
              "Phone: " + phone + "\n" +
              "Retreat: " + retreat + "\n" +
              "Niche: " + niche + "\n" +
              "Message: " + message + "\n\n" +
              "Timestamp: " + timestamp
      });
    } catch(mailError) {
      // Email sending failed, but continue
      Logger.log("Email error: " + mailError);
    }
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': 'Form submitted successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    // Return error response
    Logger.log("Error: " + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Also handle GET requests (for testing)
function doGet(e) {
  return doPost(e);
}

// Test function - run this to verify it works
function testScript() {
  var testData = {
    parameter: {
      name: "Test User",
      email: "test@example.com",
      phone: "9999999999",
      retreat: "rishikesh-jan",
      niche: "entrepreneur",
      message: "Test booking",
      status: "Testing"
    }
  };
  
  doPost(testData);
  Logger.log("Test completed! Check your sheet for new row.");
}
```

## Step 3: Deploy as Web App

1. Click **Save** (💾 icon)
2. Name it: "Booking Form Handler"
3. Click **Deploy** → **New deployment**
4. Click the gear icon ⚙️ next to "Select type"
5. Choose **Web app**
6. Configure settings:
   - **Description**: Retreat Booking Form
   - **Execute as**: Me (your Gmail address)
   - **Who has access**: Anyone

7. Click **Deploy**

## Step 4: Authorize Access

1. Click **Authorize access**
2. Choose your Google account
3. You'll see a warning "Google hasn't verified this app"
4. Click **Advanced**
5. Click **Go to [Project Name] (unsafe)**
6. Click **Allow**

## Step 5: Copy Deployment URL

After authorization, you'll see:
```
Web app URL: https://script.google.com/macros/s/AKfycbz...../exec
```

**COPY THIS ENTIRE URL!**

## Step 6: Update Your Website

1. Open `script.js` in your grow-on-trip folder
2. Find line 6:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzYOUR_DEPLOYMENT_ID/exec";
   ```

3. Replace with YOUR deployment URL:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ACTUAL_URL_HERE/exec";
   ```

4. Save the file

## Step 7: Make Sure Sheet Headers Match

In your Google Sheet, Row 1 should have these column headers:

| Timestamp | Name | Email | Phone | Retreat | Niche | Message | Status |
|-----------|------|-------|-------|---------|-------|---------|--------|

## Step 8: Test It!

1. Open your website (`index.html`)
2. Fill out the booking form
3. Click "Reserve My Spot"
4. Check your Google Sheet - a new row should appear!
5. Check your email for notification

## Optional: Change Email Address

In the code above, find line 47:
```javascript
to: "your-email@gmail.com", // CHANGE THIS TO YOUR EMAIL
```

Change to your actual email to receive booking notifications.

## Troubleshooting

### Form submits but no data appears?
- Check the Apps Script execution logs: **Executions** tab
- Make sure sheet column headers match exactly
- Verify the spreadsheet ID is correct

### CORS error in browser?
- Make sure "Who has access" is set to "Anyone"
- Redeploy as web app after making changes

### Permission error?
- Re-authorize access in deployment settings
- Make sure you're logged into correct Google account

---

## ✅ Once Done

After you update `script.js` with your deployment URL:
- Forms will automatically save to your Google Sheet
- You'll get email notifications for each booking
- Users will be redirected to payment page

**Payment Page**: Currently set to demo link `https://pages.razorpay.com/demo-payment`  
You can update this later with your real Razorpay payment link!

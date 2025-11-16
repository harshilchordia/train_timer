# Elizabeth Line Train Timer

A real-time train arrival display for Chadwell Heath Rail Station on the Elizabeth Line, showing outbound trains to London Liverpool Street.

## Features

- 🚇 Real-time train arrival information from TfL API
- ⏱️ Displays time to station in minutes and seconds
- 🔄 Auto-refreshes every 30 seconds
- 📱 Responsive design for mobile and desktop
- 🎨 Clean, modern UI with purple Elizabeth Line branding

## Setup

1. Open `app.js` and add your TfL API credentials (optional but recommended):
   ```javascript
   const APP_ID = 'your_app_id_here';
   const APP_KEY = 'your_app_key_here';
   ```

2. Open `index.html` in your web browser

## Getting TfL API Credentials

While the API works without credentials, registering for an API key gives you higher rate limits:

1. Visit https://api-portal.tfl.gov.uk/
2. Sign up for a free account
3. Get your app_id and app_key
4. Add them to `app.js`

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `app.js` - JavaScript for API calls and UI updates

## Usage

Simply open the app in a browser. It will:
- Fetch current train arrivals
- Display them sorted by arrival time (soonest first)
- Highlight trains arriving in less than 2 minutes
- Auto-refresh every 30 seconds
- Allow manual refresh with the refresh button

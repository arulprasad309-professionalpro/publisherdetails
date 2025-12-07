# Outreach Email Snippet Generator

A simple web application that generates personalized outreach email content for publisher partnerships. The app uses rule-based templates to create customized email snippets based on publisher details and partnership goals.

## Features

- Generate personalized email headlines, value propositions, and partnership pitches
- Support for three partnership types: Display Advertising, Affiliate Marketing, and Sponsorship
- Clean, user-friendly interface
- Copy-to-clipboard functionality for easy email composition
- Rule-based generation (no external APIs required)

## Project Structure

```
.
├── backend/
│   ├── server.js          # Express server and API endpoints
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── index.html         # Main HTML file
│   ├── styles.css         # Styling
│   └── app.js             # Frontend JavaScript logic
└── README.md              # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3001`

   You should see:
   ```
   Server is running on http://localhost:3001
   Health check: http://localhost:3001/api/health
   ```

### Frontend Setup

1. Open a new terminal window/tab

2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. The frontend is a static HTML/CSS/JS application. You can run it in two ways:

   **Option A: Using a simple HTTP server (recommended)**
   
   If you have Python installed:
   ```bash
   # Python 3
   python -m http.server 3000
   
   # Python 2
   python -m SimpleHTTPServer 3000
   ```
   
   Or if you have Node.js, you can use `npx`:
   ```bash
   npx http-server -p 3000
   ```

   **Option B: Open directly in browser**
   
   Simply open `frontend/index.html` in your browser (note: some browsers may have CORS restrictions)

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

1. Fill in the form with publisher details:
   - **Publisher Name**: The name of the publisher/website
   - **Domain/URL**: The website domain (e.g., techcrunch.com)
   - **Niche**: The content niche (e.g., "personal finance", "women's lifestyle")
   - **Target Geography**: Target market (e.g., "US", "UK", "GCC")
   - **Partnership Goal**: Select from Display, Affiliate, or Sponsorship

2. Click "Generate Snippet"

3. Review the generated content:
   - **Headline Options**: 2-3 email subject line suggestions
   - **Value Propositions**: Bullet points highlighting partnership benefits
   - **Reason to Partner**: A personalized paragraph ready to paste into your email

4. Click "Copy to Clipboard" to copy the paragraph to your clipboard

5. Paste into Gmail or your email client and customize as needed

## API Endpoints

### POST `/api/generate-snippet`

Generates email snippet content based on input parameters.

**Request Body:**
```json
{
  "publisherName": "TechCrunch",
  "domain": "techcrunch.com",
  "niche": "technology",
  "targetGeo": "US",
  "goal": "display"
}
```

**Response:**
```json
{
  "headlineOptions": [
    "Partnership Opportunity: Premium Display Advertising on TechCrunch",
    "..."
  ],
  "valueProps": [
    "Competitive CPM rates optimized for technology audiences in US",
    "..."
  ],
  "reasonToPartner": "Hi TechCrunch team, I came across techcrunch.com..."
}
```

### GET `/api/health`

Health check endpoint to verify the server is running.

## Troubleshooting

- **CORS errors**: Make sure the backend server is running and accessible at `http://localhost:3001`
- **Connection refused**: Verify the backend server is running on port 3001
- **Form not submitting**: Check browser console for JavaScript errors
- **Copy button not working**: Some browsers may require HTTPS for clipboard API; the fallback method should still work

## Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla HTML, CSS, JavaScript
- **No external dependencies** for email generation (pure rule-based logic)

## Future Improvements

Here are some suggested enhancements for future iterations:

1. **Save History**: Add local storage or a database to save previously generated snippets, allowing users to revisit and edit past emails.

2. **Country-Specific Templates**: Create region-specific templates that adapt language, tone, and value propositions based on the target geography (e.g., more formal for GCC, casual for US).

3. **Template Customization**: Allow users to create and save custom templates, or provide multiple template variations per goal type for different outreach styles (formal vs. casual, short vs. detailed).

4. **Export Options**: Add functionality to export snippets as formatted documents (PDF, Word) or directly integrate with email clients.

5. **A/B Testing**: Generate multiple variations of the same snippet to test different messaging approaches.

6. **Analytics Dashboard**: Track which templates and approaches generate the best response rates (if integrated with email tracking).

---

**Note**: Make sure both the backend and frontend are running simultaneously for the application to work properly.


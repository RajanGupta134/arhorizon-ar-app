# AR Horizon AR App

## Tech Stack Used
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **QR Code Generation:** [qrcode](https://www.npmjs.com/package/qrcode)
- **Frontend:** (Not specified, add if applicable)
- **Other:** REST API

## Setup Instructions
1. **Clone the repository**
   ```
   git clone <repo-url>
   cd arhorizon-ar-app
   ```
2. **Install dependencies**
   ```
   npm install
   ```
3. **Configure environment variables**
   - Create a `.env` file with your MongoDB URI and other secrets as needed.
4. **Start the server**
   ```
   npm start
   ```
   or for development:
   ```
   npm run dev
   ```

## API Endpoints

| Method | Endpoint         | Description                                 | Body/Query Params         |
|--------|------------------|---------------------------------------------|--------------------------|
| POST   | `/scan`          | Record a scan event                         | `{ timeSpent, location }`|
| GET    | `/analytics`     | Get analytics (total scans, unique users, avg time) | None               |
| GET    | `/analytics/qr`  | Generate QR code for a given URL            | `?url=<your-url>`        |

## What's Working
- QR code generation API (`/analytics/qr`)
- Scan recording API (`/scan`)
- Analytics API (`/analytics`) for total scans, unique users, and average time spent

## What's Not Working
- (List any known issues, e.g. frontend integration, error handling improvements, authentication, etc.)

## Bonus Implementations
- QR code generation endpoint
- Basic analytics (unique users, average time spent)
- Location and user agent tracking for scans
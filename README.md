# BFHL REST API

A Node.js Express REST API that processes data arrays and categorizes them into different types.

## Features

- **POST `/bfhl`**: Main endpoint for data processing
- **GET `/bfhl`**: Method discovery endpoint (returns operation_code: 1)
- **GET `/`**: Health check endpoint
- Input validation and error handling
- Data categorization (numbers, alphabets, special characters)
- Sum calculation for numbers
- String concatenation with alternating capitalization
- CORS enabled for frontend integration

## API Specification

### POST `/bfhl`

**Request:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "midhun_kakarla_29092004",
  "email": "22bce20506@vitapstudent.ac.in",
  "roll_number": "22BCE20506",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET `/bfhl`

**Response:**
```json
{
  "operation_code": 1
}
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on port 3000 by default, or use the PORT environment variable.

## Deployment on Render

This project is optimized for Render deployment:

1. **Connect Repository**: Link your GitHub repository to Render
2. **Service Configuration**:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node.js
   - **Node Version**: 18+ (specified in package.json)
3. **Environment Variables**: The app will automatically use Render's PORT environment variable

### Render Deployment Steps:
1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - Name: `bfhl-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Deploy!

## Testing

You can test the API using curl, Postman, or any HTTP client:

**Test POST endpoint:**
```bash
curl -X POST https://your-app.onrender.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["2","a","y","4","&","*","5","92","b"]}'
```

**Test GET endpoint:**
```bash
curl https://your-app.onrender.com/bfhl
```

## Project Structure

```
.
├── index.js              # Main server file
├── package.json          # Project dependencies and scripts
├── README.md             # Project documentation
├── .gitignore           # Git ignore patterns
└── .github/
    └── instructions.md   # Development guidelines
```

## License

ISC

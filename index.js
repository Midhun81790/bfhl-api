const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Middleware for parsing JSON
app.use(express.json());

// POST route for /bfhl
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    // Validate input
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input. 'data' should be an array."
      });
    }

    // Initialize arrays for different data types
    const evenNumbers = [];
    const oddNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;

    // Process each item in the data array
    data.forEach(item => {
      // Check if it's a number
      if (!isNaN(item) && !isNaN(parseFloat(item))) {
        const num = parseInt(item);
        sum += num;
        
        if (num % 2 === 0) {
          evenNumbers.push(item.toString());
        } else {
          oddNumbers.push(item.toString());
        }
      }
      // Check if it's an alphabet
      else if (/^[A-Za-z]$/.test(item)) {
        alphabets.push(item.toUpperCase());
      }
      // Everything else is considered a special character
      else if (!/^[A-Za-z0-9]$/.test(item)) {
        specialCharacters.push(item);
      }
    });

    // Create concat_string with alternating caps (reverse order)
    const reversedAlphabets = alphabets.slice().reverse();
    let concatString = '';
    reversedAlphabets.forEach((char, index) => {
      if (index % 2 === 0) {
        concatString += char; // First letter uppercase (already uppercase from processing)
      } else {
        concatString += char.toLowerCase(); // Next letter lowercase
      }
    });

    // Response object
    const response = {
      is_success: true,
      user_id: "midhun_kakarla_29092004",
      email: "22bce20506@vitapstudent.ac.in",
      roll_number: "22BCE20506",
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sum.toString(),
      concat_string: concatString
    };

    res.json(response);

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      message: "Internal server error"
    });
  }
});

// GET route for /bfhl - for method discovery
app.get('/bfhl', (req, res) => {
  res.status(200).json({
    operation_code: 1
  });
});

// Health check route
app.get('/', (req, res) => {
  res.json({
    message: "BFHL API is running",
    endpoints: {
      "POST /bfhl": "Main data processing endpoint"
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;

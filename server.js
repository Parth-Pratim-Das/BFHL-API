// server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// User details - Replace with your actual details
const USER_DETAILS = {
  full_name: "john_doe", // Replace with your full name in lowercase
  email: "john.doe@example.com", // Replace with your email
  roll_number: "21BCE1234", // Replace with your college roll number
  birth_date: "17091999" // Replace with your birth date in ddmmyyyy format
};

// Helper function to process the input array
function processArray(data) {
  const evenNumbers = [];
  const oddNumbers = [];
  const alphabets = [];
  const specialChars = [];
  let numberSum = 0;
  const allAlphabets = [];

  // Process each item in the array
  data.forEach(item => {
    const str = String(item);
    
    // Check if it's a number
    if (!isNaN(item) && !isNaN(parseFloat(item))) {
      const num = parseInt(item);
      numberSum += num;
      
      if (num % 2 === 0) {
        evenNumbers.push(item);
      } else {
        oddNumbers.push(item);
      }
    }
    // Check if it's alphabetic (single character)
    else if (/^[a-zA-Z]$/.test(str)) {
      alphabets.push(str.toUpperCase());
      allAlphabets.push(str.toLowerCase());
    }
    // Check for special characters
    else if (/^[^a-zA-Z0-9]$/.test(str)) {
      specialChars.push(str);
    }
  });

  // Create alternating caps string from alphabets in reverse order
  const reversedAlphabets = allAlphabets.reverse();
  const alternatingCaps = reversedAlphabets.map((char, index) => {
    return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
  }).join('');

  return {
    evenNumbers,
    oddNumbers,
    alphabets,
    specialChars,
    numberSum,
    alternatingCaps
  };
}

// POST /bfhl endpoint
app.post('/bfhl', (req, res) => {
  try {
    // Validate request body
    if (!req.body || !req.body.data || !Array.isArray(req.body.data)) {
      return res.status(400).json({
        is_success: false,
        user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
        email: USER_DETAILS.email,
        roll_number: USER_DETAILS.roll_number,
        message: "Invalid input: 'data' field must be an array"
      });
    }

    const inputData = req.body.data;
    
    // Process the input array
    const result = processArray(inputData);
    
    // Create response object
    const response = {
      is_success: true,
      user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
      email: USER_DETAILS.email,
      roll_number: USER_DETAILS.roll_number,
      even_numbers: result.evenNumbers,
      odd_numbers: result.oddNumbers,
      alphabets: result.alphabets,
      special_characters: result.specialChars,
      sum_of_numbers: result.numberSum,
      concatenated_alphabets_reverse_alternating: result.alternatingCaps
    };

    res.status(200).json(response);
    
  } catch (error) {
    console.error('Error processing request:', error);
    
    res.status(500).json({
      is_success: false,
      user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
      email: USER_DETAILS.email,
      roll_number: USER_DETAILS.roll_number,
      message: "Internal server error"
    });
  }
});

// GET /bfhl endpoint (optional - for testing)
app.get('/bfhl', (req, res) => {
  res.status(200).json({
    operation_code: 1
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'API is running',
    timestamp: new Date().toISOString()
  });
});

// Handle 404 for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    is_success: false,
    message: 'Route not found'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
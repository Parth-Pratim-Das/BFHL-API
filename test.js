// test.js
const http = require('http');

// Test data
const testData = {
  data: ["M", "1", "334", "4", "B", "Z", "a", "7", "@", "#"]
};

// Test function
function testAPI() {
  const postData = JSON.stringify(testData);
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/bfhl',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    
    let responseData = '';
    
    res.on('data', (chunk) => {
      responseData += chunk;
    });
    
    res.on('end', () => {
      console.log('Response Body:');
      console.log(JSON.stringify(JSON.parse(responseData), null, 2));
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  // Write data to request body
  req.write(postData);
  req.end();
}

// Run test
console.log('Testing BFHL API...');
console.log('Test Input:', JSON.stringify(testData, null, 2));
console.log('---');

setTimeout(testAPI, 1000); // Wait for server to start
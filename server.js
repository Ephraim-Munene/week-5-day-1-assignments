// ============================================================================
// WEEK 5 DAY 1 ASSIGNMENT: Express Endpoints from Scratch


import express from 'express';

// CREATE AN APP: Express gives us a function. When we call it, it creates
// an "application" object — basically our server that will listen for requests
const app = express();

// MIDDLEWARE: This tells Express to automatically parse JSON data
// When someone sends us JSON (like in a POST request), Express will convert
// it into a JavaScript object we can use
// 'app.use()' means "use this for every request"
app.use(express.json());


// DATA: Our in-memory "database" of Kenyan cities

let cities = [
  { id: 1, name: "Nairobi", county: "Nairobi", population: 4397073 },
  { id: 2, name: "Mombasa", county: "Mombasa", population: 1208333 },
  { id: 3, name: "Kisumu", county: "Kisumu", population: 610082 },
  { id: 4, name: "Nakuru", county: "Nakuru", population: 570674 },
  { id: 5, name: "Eldoret", county: "Uasin Gishu", population: 475716 },
  { id: 6, name: "Thika", county: "Kiambu", population: 279429 },
  { id: 7, name: "Malindi", county: "Kilifi", population: 207253 },
  { id: 8, name: "Kitale", county: "Trans-Nzoia", population: 220111 }
];


// TASK 1: GET /api/cities — Read cities (with optional filtering)
// 'app.get()' tells Express: "when someone makes a GET request to this URL,
// run this function"
// The first argument '/api/cities' is the URL path
// The second argument is a callback function that runs when someone visits that URL
// 'req' = request (the incoming data from the client)
// 'res' = response (what we send back to the client)
app.get('/api/cities', (req, res) => {
  
  // 'req.query' contains any query parameters from the URL
  // Example: /api/cities?county=Nairobi → req.query = { county: "Nairobi" }
  // We use object destructuring to pull out 'county' and 'minPopulation'
  const { county, minPopulation } = req.query;
  
  // Start with ALL cities. We use 'let' because we'll filter this list
  // The '...' spread operator creates a COPY of the array so we don't
  // accidentally modify the original 'cities' array
  let result = [...cities];
  
  // FILTER BY COUNTY:
  // If 'county' was provided in the query (it's not undefined/empty)
  if (county) {
    // 'filter()' goes through every city and keeps only the ones where
    // the callback function returns 'true'
    result = result.filter(city => {
      // 'toLowerCase()' makes the comparison case-insensitive
      // So "nairobi", "Nairobi", and "NAIROBI" all match
      return city.county.toLowerCase() === county.toLowerCase();
    });
  }
  
  // FILTER BY MINIMUM POPULATION:
  // If 'minPopulation' was provided
  if (minPopulation) {
    // 'Number()' converts the string from the URL into an actual number
    // (Everything in a URL is a string by default)
    const minPop = Number(minPopulation);
    
    // 'filter()' keeps only cities with population GREATER THAN OR EQUAL to minPop
    result = result.filter(city => city.population >= minPop);
  }
  
  // SEND THE RESPONSE:
  // 'res.status(200)' sets the HTTP status code to 200 (OK/Success)
  // '.json()' sends back JSON data and automatically sets the Content-Type header
  // We send back an object with three properties: success, count, and data
  res.status(200).json({
    success: true,        // true because the request succeeded
    count: result.length, // how many cities matched the filters
    data: result          // the actual array of city objects
  });
});

// ============================================================================
// TASK 2: POST /api/cities — Create a new city
// ============================================================================
// 'app.post()' handles POST requests (used to CREATE new data)
app.post('/api/cities', (req, res) => {
  
  // 'req.body' contains the JSON data the client sent us
  // Thanks to 'express.json()' middleware above, this is already a JS object
  const { name, county, population } = req.body;
  
  // VALIDATION: Check if required fields are present and valid
  // '!' means "not" — so '!name' means "if name is missing/empty"
  // 'typeof name !== "string"' checks if it's actually text
  // '.trim()' removes spaces from the ends, and if the result is empty (''),
  // then the user sent just spaces
  if (!name || typeof name !== 'string' || name.trim() === '' ||
      !county || typeof county !== 'string' || county.trim() === '') {
    
    // If validation fails, send back a 400 status (Bad Request)
    // and an error message
    return res.status(400).json({
      success: false,
      error: "Name and county are required"
    });
  }
  
  // Validate population: must be a number and must be positive (> 0)
  // 'typeof population !== "number"' catches if they sent a string
  // 'population <= 0' catches negative numbers or zero
  if (typeof population !== 'number' || population <= 0) {
    return res.status(400).json({
      success: false,
      error: "Population must be a positive number"
    });
  }
  
  // AUTO-GENERATE ID:
  // We find the highest existing ID and add 1
  // 'map(city => city.id)' creates an array of just the IDs: [1, 2, 3, ...]
  // 'Math.max(...)' finds the biggest number in that array
  // The '...' spreads the array into individual arguments for Math.max
  // If there are no cities (edge case), we default to 0, so new ID is 1
  const newId = cities.length > 0 ? Math.max(...cities.map(city => city.id)) + 1 : 1;
  
  // Create the new city object
  const newCity = {
    id: newId,
    name: name.trim(),      // .trim() removes accidental spaces
    county: county.trim(),
    population: population
  };
  
  // Add the new city to our array
  // '.push()' adds to the end of the array
  cities.push(newCity);
  
  // Send back 201 status (Created) and the new city
  res.status(201).json({
    success: true,
    data: newCity
  });
});

// ============================================================================
// TASK 3: DELETE /api/cities/:id — Remove a city
// ============================================================================
// ':id' is a URL PARAMETER — it's a placeholder for any number
// Example: DELETE /api/cities/3 means ':id' becomes '3'
app.delete('/api/cities/:id', (req, res) => {
  
  // 'req.params' contains the URL parameters
  // 'req.params.id' is the ID from the URL, but it's a STRING
  // We convert it to a number using 'Number()'
  const id = Number(req.params.id);
  
  // Find the index of the city with this ID
  // 'findIndex()' goes through the array and returns the position (index)
  // of the first item where the callback returns 'true'
  // If no match is found, it returns -1
  const index = cities.findIndex(city => city.id === id);
  
  // If index is -1, the city doesn't exist
  if (index === -1) {
    // 404 = Not Found (the resource doesn't exist)
    return res.status(404).json({
      success: false,
      error: `City with ID ${id} not found`
    });
  }
  
  // 'splice()' removes items from an array
  // First argument: the index to start at
  // Second argument: how many items to remove (1)
  // It RETURNS the removed items as an array, so '[0]' gets the first (only) one
  const deletedCity = cities.splice(index, 1)[0];
  
  // Send back success response
  res.status(200).json({
    success: true,
    message: "City deleted",
    data: deletedCity
  });
});

// ============================================================================
// BONUS: GET /api/cities/:id — Get a single city by ID
// ============================================================================
app.get('/api/cities/:id', (req, res) => {
  const id = Number(req.params.id);
  
  // 'find()' searches the array and returns the first matching item
  // If no match, it returns 'undefined'
  const city = cities.find(city => city.id === id);
  
  if (!city) {
    return res.status(404).json({
      success: false,
      error: `City with ID ${id} not found`
    });
  }
  
  res.status(200).json({
    success: true,
    data: city
  });
});

// ============================================================================
// BONUS: PATCH /api/cities/:id — Partially update a city
// ============================================================================
// 'PATCH' means "update only the fields provided, keep the rest as-is"
// This is different from 'PUT' which usually replaces the entire resource
app.patch('/api/cities/:id', (req, res) => {
  const id = Number(req.params.id);
  
  // Find the city we want to update
  const city = cities.find(city => city.id === id);
  
  if (!city) {
    return res.status(404).json({
      success: false,
      error: `City with ID ${id} not found`
    });
  }
  
  // 'req.body' contains only the fields the user wants to change
  // We destructure to see what they sent
  const { name, county, population } = req.body;
  
  // Only update 'name' if the user provided it (not undefined)
  if (name !== undefined) {
    // Validate it's a non-empty string
    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({
        success: false,
        error: "Name must be a non-empty string"
      });
    }
    city.name = name.trim();
  }
  
  // Only update 'county' if provided
  if (county !== undefined) {
    if (typeof county !== 'string' || county.trim() === '') {
      return res.status(400).json({
        success: false,
        error: "County must be a non-empty string"
      });
    }
    city.county = county.trim();
  }
  
  // Only update 'population' if provided
  if (population !== undefined) {
    if (typeof population !== 'number' || population <= 0) {
      return res.status(400).json({
        success: false,
        error: "Population must be a positive number"
      });
    }
    city.population = population;
  }
  
  // Send back the updated city
  res.status(200).json({
    success: true,
    data: city
  });
});

// ============================================================================
// START THE SERVER
// ============================================================================
// 'app.listen()' starts the server and makes it listen for incoming requests
// The first argument (3000) is the PORT number — like a door number on a building
// The second argument is a function that runs once the server starts
const PORT = 3000;
app.listen(PORT, () => {
  // This console.log only runs in your terminal, not in the browser
  console.log(`Server is running on http://localhost:${PORT}`);
});
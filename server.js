/**
 * ==========================================
 * DIGIPIN API SERVER - ENTRY POINT
 * ==========================================
 * DEFINITION: This file is the main entry point that starts the DIGIPIN API server.
 * 
 * MEANING: When you run 'npm start' or 'npm run dev', this is the first file
 * that executes. It loads configuration, imports the Express app, and starts
 * listening for HTTP requests on a specified port.
 * 
 * PURPOSE: Bootstraps (starts) the entire DIGIPIN API application.
 * 
 * ANALOGY: Think of this file as the "power on switch" for the server:
 *   - It loads the building plans (app.js)
 *   - It sets up the electrical connections (.env)
 *   - It turns on the lights (app.listen)
 *   - Visitors can now enter through the door (PORT)
 * 
 * EXECUTION FLOW:
 *   1. Load environment variables from .env file
 *   2. Import configured Express app from src/app.js
 *   3. Determine which port to listen on
 *   4. Start server listening for incoming requests
 *   5. Display message confirming server is running
 */

// ==========================================
// STEP 1: LOAD ENVIRONMENT VARIABLES
// ==========================================

/**
 * DOTENV CONFIGURATION
 * CODE: require('dotenv').config();
 * 
 * DEFINITION: Loads environment variables from .env file into process.env
 * 
 * MEANING: Makes secret configuration (passwords, API keys, settings)
 * available to the application without hardcoding them
 * 
 * WHY NEEDED:
 *   - Keep secrets out of source code
 *   - Different settings for dev/staging/production
 *   - Never commit .env to git (security risk!)
 *   - Easy configuration management
 * 
 * HOW IT WORKS:
 *   1. Looks for .env file in project root
 *   2. Reads each line in format: KEY=VALUE
 *   3. Adds variables to process.env object
 *   4. Now accessible anywhere via process.env.KEY_NAME
 * 
 * EXAMPLE .env FILE:
 *   PORT=3000
 *   NODE_ENV=development
 *   API_KEY=secret123
 *   DB_URL=mongodb://localhost:27017
 * 
 * ACCESSING IN CODE:
 *   process.env.PORT        → "3000"
 *   process.env.NODE_ENV    → "development"
 *   process.env.API_KEY     → "secret123"
 *   process.env.DB_URL      → "mongodb://localhost:27017"
 * 
 * ANALOGY: Like a filing drawer that stores sensitive documents.
 * You open the drawer (.config()) to access them later.
 * 
 * MUST BE FIRST: Always call this at the very beginning before importing
 * other files that might need environment variables.
 */
require('dotenv').config();

// ==========================================
// STEP 2: IMPORT CONFIGURED EXPRESS APP
// ==========================================

/**
 * IMPORT EXPRESS APPLICATION
 * CODE: const app = require('./src/app');
 * 
 * DEFINITION: Imports the configured Express application instance from app.js
 * 
 * MEANING: Gets the fully configured Express server with all:
 *   - Middleware setup (CORS, JSON parsing, logging)
 *   - Routes configured (API endpoints)
 *   - Swagger documentation setup
 *   - Error handling
 * 
 * FILE LOCATION: ./src/app.js
 *   - Relative path from server.js
 *   - 'src/' folder contains core application logic
 *   - app.js exports the configured Express app
 * 
 * WHAT app CONTAINS:
 *   ```javascript
 *   const app = express();
 *   app.use(cors());
 *   app.use(express.json());
 *   app.use(morgan('dev'));
 *   app.use('/api/digipin', digipinRoutes);
 *   app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
 *   module.exports = app;
 *   ```
 * 
 * ANALOGY: Like ordering a sandwich from a deli:
 *   - Deli (app.js) prepares the sandwich with all toppings
 *   - You (server.js) receive the finished sandwich
 *   - You just need to serve it to customers
 * 
 *   Instead of building the sandwich yourself, you import
 *   the pre-built one from somewhere else.
 */
const app = require('./src/app');

// ==========================================
// STEP 3: DETERMINE PORT NUMBER
// ==========================================

/**
 * PORT CONFIGURATION
 * CODE: const PORT = process.env.PORT || 5000;
 * 
 * DEFINITION: Determines which network port the server listens on
 * 
 * LOGICAL FLOW:
 *   process.env.PORT || 5000
 *   ├─ First condition: process.env.PORT (from .env file)
 *   │  If exists and has value → Use it
 *   │  If undefined or falsy → Skip to next
 *   │
 *   └─ Fallback: 5000
 *      If PORT not in .env → Use default 5000
 * 
 * MEANING OF ||: "OR operator" - use left side if truthy, else right side
 *   true || 5000      → true
 *   3000 || 5000      → 3000
 *   undefined || 5000 → 5000
 *   null || 5000      → 5000
 *   "" || 5000        → 5000
 * 
 * WHAT IS A PORT:
 *   - Network endpoint number (0-65535)
 *   - Like apartment numbers in a building
 *   - Server listens on specific port for incoming requests
 *   - Access via: http://localhost:PORT
 * 
 * EXAMPLE SCENARIOS:
 *   
 *   Scenario 1: .env has PORT=3000
 *     → PORT = 3000
 *     → Server accessible at http://localhost:3000
 *   
 *   Scenario 2: .env missing or PORT not set
 *     → PORT = 5000 (default)
 *     → Server accessible at http://localhost:5000
 *   
 *   Scenario 3: .env has PORT=8080
 *     → PORT = 8080
 *     → Server accessible at http://localhost:8080
 * 
 * FLEXIBILITY: 
 *   - Developer can change port in .env without code change
 *   - Production can use different port than development
 *   - Avoids port conflicts if multiple servers running
 * 
 * ANALOGY: Like a taxi dispatch center:
 *   - If dispatch center has a primary phone number, use it
 *   - If not available, use the backup number
 *   - Callers reach you either way
 * 
 * BEST PRACTICE: Use environment variable in production,
 * fallback to sensible default for development.
 */
const PORT = process.env.PORT || 5000;

// ==========================================
// STEP 4: START SERVER AND LISTEN FOR REQUESTS
// ==========================================

/**
 * START EXPRESS SERVER
 * CODE: app.listen(PORT, () => { ... });
 * 
 * DEFINITION: Starts the HTTP server and begins listening for incoming requests
 * 
 * PARAMETERS:
 *   PORT (number): Which port to listen on
 *           → Server will accept requests at http://localhost:PORT
 *   
 *   Callback function: Executes when server successfully starts
 *           → Confirms server is running
 *           → Displays helpful information
 * 
 * HOW IT WORKS:
 *   1. app.listen(5000) → Server binds to port 5000
 *   2. Server becomes active and "listens" for incoming HTTP requests
 *   3. Any GET/POST/PUT/DELETE to http://localhost:5000 → server receives
 *   4. Callback function runs (confirmatory message printed)
 *   5. Server stays running, waiting for clients
 * 
 * EXECUTION TIMELINE:
 *   
 *   BEFORE app.listen():
 *   - Server is configured but NOT running
 *   - No one can access it yet
 *   
 *   DURING app.listen():
 *   - Server starts listening
 *   - Callback function executes
 *   - Console message appears
 *   
 *   AFTER app.listen():
 *   - Server is actively running
 *   - Waiting for HTTP requests
 *   - Will keep running until process stops (Ctrl+C)
 * 
 * CALLBACK FUNCTION EXPLANATION:
 *   () => { console.log(...) }
 *   
 *   Arrow function that runs when server successfully starts:
 *   ```javascript
 *   () => {
 *     console.log(`DIGIPIN API is running and API docs can be found at 
 *                  http://localhost:${PORT}/api-docs`);
 *   }
 *   ```
 * 
 * TEMPLATE STRING BREAKDOWN:
 *   ${PORT} → JavaScript code executed and inserted
 *            If PORT=5000 → string becomes "5000"
 *            Creates dynamic message without concatenation
 * 
 * EXAMPLE OUTPUT:
 *   If PORT=5000:
 *     "DIGIPIN API is running and API docs can be found at 
 *      http://localhost:5000/api-docs"
 *   
 *   If PORT=3000:
 *     "DIGIPIN API is running and API docs can be found at 
 *      http://localhost:3000/api-docs"
 * 
 * WHAT HAPPENS NEXT:
 *   1. Server prints the confirmation message
 *   2. Server keeps running (doesn't exit)
 *   3. Waiting for clients to make requests
 *   4. Processes requests as they arrive
 *   5. Continues until:
 *      - User presses Ctrl+C
 *      - Process crashes
 *      - Server explicitly shut down
 * 
 * ACCESSING THE API:
 *   - API endpoints: http://localhost:5000/api/digipin/encode
 *   - API docs: http://localhost:5000/api-docs
 *   - Swagger interface: visual, interactive API documentation
 * 
 * ANALOGY: Like opening a restaurant:
 *   - Configuration = Designing the menu, kitchen setup
 *   - app.listen() = Unlocking the doors
 *   - Callback = Turning on the OPEN sign
 *   - Server running = Restaurant accepting customers
 *   - Ctrl+C = Closing the restaurant
 */
app.listen(PORT, () => {
/**
 * CONSOLE MESSAGE - SERVER START CONFIRMATION
 * CODE: console.log(`DIGIPIN API is running and API docs can be found at...`);
 * 
 * DEFINITION: Prints confirmation message to terminal/console that server started
 * 
 * MEANING: Lets the developer know:
 *   1. Server successfully started ✓
 *   2. Server is running on which port
 *   3. Where to access the API documentation
 * 
 * OUTPUT APPEARANCE:
 *   ```
 *   DIGIPIN API is running and API docs can be found at at http://localhost:5000/api-docs
 *   ```
 *   (Note: There's a double "at at" in the original message - could be fixed to "at")
 * 
 * WHAT HAPPENS AFTER:
 *   - Message appears in terminal
 *   - Server continues running
 *   - Server is ready to receive requests
 *   - Developer can now open browser to access API
 * 
 * PRACTICAL USAGE:
 *   
 *   Step 1: Developer runs 'npm start'
 *   Step 2: This console.log executes and prints message
 *   Step 3: Developer sees: "DIGIPIN API is running and API docs can be found at http://localhost:5000/api-docs"
 *   Step 4: Developer opens that URL in browser
 *   Step 5: Swagger UI interactive documentation appears
 *   Step 6: Developer can test endpoints directly in browser
 * 
 * COMPONENTS OF THE MESSAGE:
 *   
 *   "DIGIPIN API is running"
 *   └─ Confirms server is active and started successfully
 *   
 *   "API docs can be found at"
 *   └─ Directs user to documentation location
 *   
 *   "http://localhost:${PORT}/api-docs"
 *   ├─ http:// → Browser protocol
 *   ├─ localhost → Local machine (127.0.0.1)
 *   ├─ ${PORT} → Dynamic port number inserted
 *   │          → If PORT=5000 → "http://localhost:5000/api-docs"
 *   │          → If PORT=3000 → "http://localhost:3000/api-docs"
 *   └─ /api-docs → Swagger UI endpoint
 * 
 * TEMPLATE LITERAL (Backticks):
 *   Regular string: "hello " + name  → requires concatenation
 *   Template: `hello ${name}`         → embedded expressions
 *   
 *   Advantages:
 *   - More readable
 *   - No concatenation needed
 *   - Expressions evaluated automatically
 *   - Multi-line strings supported
 * 
 * CONSOLE.LOG PURPOSE:
 *   Debugging and information output
 *   - Appears in terminal when running 'npm start'
 *   - Helpful for development
 *   - Guides user on what to do next
 *   - Confirms successful startup
 * 
 * ANALOGY: Like a restaurant wait staff greeting customers:
 *   "Welcome to DIGIPIN! Your table is ready, and our menu is at this link."
 *   Tells them:
 *   - We're open and ready
 *   - Where to find what they need
 */
console.log(`DIGIPIN API is running and API docs can be found at at http://localhost:${PORT}/api-docs`);
});

// ==========================================
// EXECUTION SUMMARY
// ==========================================

/**
 * WHAT HAPPENS WHEN YOU RUN THIS FILE
 * 
 * COMMAND: npm start
 * ↓
 * Executes: node server.js
 * ↓
 * LINE 1: require('dotenv').config()
 *   ├─ Reads .env file from project root
 *   ├─ Loads environment variables
 *   └─ Variables now available via process.env
 * ↓
 * LINE 2: const app = require('./src/app')
 *   ├─ Imports Express app from src/app.js
 *   ├─ App has all middleware, routes, and Swagger configured
 *   └─ 'app' variable now holds Express instance
 * ↓
 * LINE 3: const PORT = process.env.PORT || 5000
 *   ├─ Checks if PORT defined in environment
 *   ├─ Uses PORT from .env if exists
 *   └─ Falls back to 5000 if not defined
 * ↓
 * LINE 4: app.listen(PORT, () => { ... })
 *   ├─ Server binds to the specified PORT
 *   ├─ Starts listening for HTTP requests
 *   ├─ Callback function executes on successful start
 *   ├─ Console message appears showing server is running
 *   └─ SERVER IS NOW LIVE AND ACCEPTING REQUESTS
 * ↓
 * RESULT: Server running on http://localhost:PORT
 *   ├─ API endpoints available at: http://localhost:PORT/api/digipin/*
 *   ├─ Swagger docs at: http://localhost:PORT/api-docs
 *   └─ Server continues running until stopped (Ctrl+C)
 * 
 * ==========================================
 * TYPICAL WORKFLOW
 * ==========================================
 * 
 * 1. DEVELOPER RUNS SERVER
 *    $ npm start
 * 
 * 2. SERVER STARTS (THIS FILE EXECUTES)
 *    ✓ Environment variables loaded
 *    ✓ Express app configured
 *    ✓ Port determined
 *    ✓ Server listening
 * 
 * 3. CONFIRMATION MESSAGE APPEARS
 *    "DIGIPIN API is running and API docs can be found at http://localhost:5000/api-docs"
 * 
 * 4. DEVELOPER OPENS BROWSER
 *    URL: http://localhost:5000/api-docs
 * 
 * 5. SWAGGER UI DOCUMENTATION APPEARS
 *    Interactive API explorer where you can:
 *    - See all endpoints
 *    - View request/response formats
 *    - Test endpoints directly
 *    - View actual results
 * 
 * 6. DEVELOPER WORKS WITH API
 *    Can test encoding: POST /api/digipin/encode
 *    Can test decoding: POST /api/digipin/decode
 *    Can use GET with query params
 * 
 * 7. STOP SERVER
 *    Press Ctrl+C in terminal
 *    Server stops and releases the port
 * 
 * ==========================================
 * DETAILED FILE BREAKDOWN
 * ==========================================
 * 
 * server.js (THIS FILE - 9 LINES)
 * ├─ Purpose: Start the server
 * ├─ Loaded by: npm start / npm run dev
 * └─ What it does:
 *    1. Load config from .env
 *    2. Import configured Express app
 *    3. Determine port
 *    4. Start server listening
 *    5. Show confirmation message
 * 
 * src/app.js (REFERENCED)
 * ├─ Purpose: Configure Express app
 * ├─ Loaded by: server.js (this file)
 * └─ What it contains:
 *    1. Express instance creation
 *    2. Middleware setup (CORS, JSON, logging)
 *    3. Route mounting
 *    4. Swagger UI setup
 *    5. App export
 * 
 * src/routes/digipin.routes.js (REFERENCED BY app.js)
 * ├─ Purpose: Define API endpoints
 * └─ What it contains:
 *    1. POST /encode endpoint
 *    2. POST /decode endpoint
 *    3. GET /encode endpoint
 *    4. GET /decode endpoint
 * 
 * src/digipin.js (REFERENCED BY routes)
 * ├─ Purpose: Core DIGIPIN encoding/decoding logic
 * └─ What it contains:
 *    1. getDigiPin(lat, lon) function
 *    2. getLatLngFromDigiPin(code) function
 *    3. Grid definitions
 *    4. Bounds validation
 * 
 * .env (REFERENCED BY THIS FILE)
 * ├─ Purpose: Environment configuration
 * └─ What it contains:
 *    1. PORT=5000 (or different port)
 *    2. NODE_ENV=development
 *    3. Other configuration
 * 
 * swagger.yaml (REFERENCED BY app.js)
 * ├─ Purpose: API specification
 * └─ What it contains:
 *    1. Endpoint documentation
 *    2. Request/response formats
 *    3. Examples
 *    4. Interactive Swagger UI data
 * 
 * ==========================================
 * ENVIRONMENT SETUP GUIDE
 * ==========================================
 * 
 * CREATE .env FILE IN PROJECT ROOT:
 * 
 *   PORT=5000
 *   NODE_ENV=development
 * 
 * THEN RUN:
 * 
 *   npm install          # Install dependencies
 *   npm start            # Start server (uses node)
 *   npm run dev          # Start server (uses nodemon, auto-restart)
 * 
 * BROWSER:
 * 
 *   http://localhost:5000/api-docs      # Swagger UI
 *   http://localhost:5000/api/digipin/encode?...  # API endpoint
 * 
 * ==========================================
 * COMMON ISSUES & SOLUTIONS
 * ==========================================
 * 
 * ISSUE: "Port 5000 already in use"
 * SOLUTION: 
 *   Option 1: Kill process using port 5000
 *   Option 2: Use different port - add to .env: PORT=3000
 *   Option 3: Use lsof -i :5000 on Mac/Linux to find process
 * 
 * ISSUE: "Cannot find module './src/app'"
 * SOLUTION:
 *   - Check that src/app.js file exists
 *   - Check path is correct (relative to server.js)
 *   - Run npm install to install dependencies
 * 
 * ISSUE: "dotenv is not defined"
 * SOLUTION:
 *   - Run: npm install dotenv
 *   - Make sure .env file exists in project root
 * 
 * ISSUE: "Server starts but API not responding"
 * SOLUTION:
 *   - Check if .env PORT matches browser URL port
 *   - Verify Express app is configured correctly in src/app.js
 *   - Check browser console for CORS errors
 * 
 * ==========================================
 * KEY CONCEPTS SUMMARY
 * ==========================================
 * 
 * DOTENV ........... Loads secrets from .env file
 * REQUIRE .......... Imports another JavaScript module/file
 * CONST ............ Variable that cannot be changed
 * PROCESS.ENV ..... Object storing environment variables
 * || (OR) ......... Use left if truthy, else use right
 * APP.LISTEN ...... Starts server on specified port
 * ARROW FUNCTION .. () => { } syntax for callback
 * TEMPLATE LITERAL ` ${variable} ` for string interpolation
 * CALLBACK ........ Function that runs when something completes
 * PORT ............ Network endpoint for communication
 * HTTP ............ Protocol for web requests
 * LOCALHOST ....... Local machine (127.0.0.1)
 * SWAGGER ......... Interactive API documentation tool
 */

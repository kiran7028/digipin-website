/**
 * ==========================================
 * EXPRESS APPLICATION CONFIGURATION
 * ==========================================
 * This file sets up the core Express server and configures all
 * essential middleware and routes for the DIGIPIN API.
 * 
 * ANALOGY: Think of this file as the "main reception desk" of a
 * company building. It decides:
 * - Who can enter (CORS)
 * - What format documents come in (JSON parsing)
 * - Who visits and when (logging)
 * - Where to direct visitors (routing)
 * - How to show the company handbook (Swagger docs)
 */

// ==========================================
// DEPENDENCY IMPORTS
// ==========================================

/**
 * EXPRESS - Web Server Framework
 * DEFINITION: A minimal and flexible Node.js web application framework
 * USAGE: Creates the core HTTP server that handles requests and responses
 * ANALOGY: The "skeleton" of our web service - it provides the basic structure
 * that all other components attach to
 */
const express = require('express');

/**
 * CORS (Cross-Origin Resource Sharing)
 * DEFINITION: A middleware that enables secure communication between
 * different domains/origins
 * USAGE: Allows frontend applications from different domains to make
 * requests to this API
 * ANALOGY: A "security guard" that checks if requests from other websites
 * are allowed to talk to our server, preventing unauthorized access
 */
const cors = require('cors');

/**
 * MORGAN - HTTP Request Logger
 * DEFINITION: A logging middleware for HTTP requests
 * USAGE: Logs detailed information about each incoming request (method,
 * URL, status code, response time, etc.)
 * ANALOGY: A "security camera" that records every visitor entering the
 * building - who they are, what they asked for, and when they left
 */
const morgan = require('morgan');

/**
 * DIGIPIN ROUTES
 * DEFINITION: Custom route handlers specific to the DIGIPIN API features
 * USAGE: Contains all endpoint definitions for DIGIPIN functionality
 * ANALOGY: The "department" in our company building - handles all
 * DIGIPIN-related requests
 */
const digipinRoutes = require('./routes/digipin.routes');

/**
 * SWAGGER UI EXPRESS
 * DEFINITION: Middleware that serves Swagger UI (a visual API documentation interface)
 * USAGE: Displays interactive API documentation in a web browser
 * ANALOGY: The "employee handbook display" that shows clients how to use
 * the API with interactive examples
 */
const swaggerUi = require('swagger-ui-express');

/**
 * YAML - YAML Parser
 * DEFINITION: A library that parses YAML format files into JavaScript objects
 * USAGE: Converts swagger.yaml specification file into a JavaScript object
 * ANALOGY: A "translator" that converts documentation written in YAML format
 * into a format the application can understand
 */
const YAML = require('yaml');

/**
 * FS (File System)
 * DEFINITION: Node.js built-in module for file system operations
 * USAGE: Reads files from the server's disk (e.g., reading swagger.yaml)
 * ANALOGY: A "file cabinet" that allows us to retrieve documents stored
 * on the server's hard drive
 */
const fs = require('fs');

/**
 * PATH - Path Utilities
 * DEFINITION: Node.js built-in module for working with file and directory paths
 * USAGE: Constructs file paths in a platform-independent way and resolves them
 * ANALOGY: A "GPS system" that helps us navigate to files regardless of
 * what operating system the server is running on
 */
const path = require('path');

// ==========================================
// SWAGGER DOCUMENTATION CONFIGURATION
// ==========================================

/**
 * SWAGGER DOCUMENT SETUP
 * DEFINITION: Loads and parses the Swagger/OpenAPI specification file
 * 
 * PROCESS BREAKDOWN:
 * 1. path.join(__dirname, '../swagger.yaml')
 *    - Constructs the full path to swagger.yaml file (goes up one directory)
 *    - __dirname = current directory (src/)
 *    - '../' = parent directory (project root)
 * 
 * 2. fs.readFileSync(..., 'utf8')
 *    - Reads the swagger.yaml file synchronously (waits for completion)
 *    - 'utf8' = encoding format (standard text)
 * 
 * 3. YAML.parse(...)
 *    - Converts YAML format into a JavaScript object
 * 
 * ANALOGY: Imagine you have an employee manual in a foreign language file.
 * We find the manual (path), read it (fs), and translate it (YAML.parse)
 * so the application can understand it.
 */
const swaggerDocument = YAML.parse(fs.readFileSync(path.join(__dirname, '../swagger.yaml'), 'utf8'));

// ==========================================
// EXPRESS APP INSTANTIATION
// ==========================================

/**
 * CREATE EXPRESS APPLICATION
 * DEFINITION: Instantiates a new Express application object
 * USAGE: This is the main object that handles all HTTP requests and responses
 * ANALOGY: Creating the "main office desk" where all business happens
 */
const app = express();

// ==========================================
// MIDDLEWARE SETUP
// ==========================================

/**
 * CORS MIDDLEWARE
 * DEFINITION: Enables Cross-Origin Resource Sharing
 * USAGE: Allows browsers/clients from different domains to access this API
 * WHY: Without CORS, browsers block requests from different domains for security
 * ANALOGY: Installing an "intercom system" that lets people from other
 * buildings communicate with people in our building safely
 * 
 * EXAMPLE SCENARIO:
 * Frontend at "https://digipin-frontend.com" can now call API at "https://api.digipin.com"
 * Without CORS middleware, this request would be blocked by the browser
 */
app.use(cors());

/**
 * JSON PARSING MIDDLEWARE
 * DEFINITION: Automatically parses incoming request bodies with JSON content
 * USAGE: Converts JSON strings in request body to JavaScript objects
 * WHY: APIs typically receive data in JSON format
 * ANALOGY: A "mail sorting machine" that opens envelopes (raw JSON) and
 * extracts the contents (JavaScript objects) so the application can read them
 * 
 * EXAMPLE:
 * Raw request body: '{"name": "John", "age": 30}'
 * After middleware: { name: "John", age: 30 }
 */
app.use(express.json());

/**
 * MORGAN LOGGING MIDDLEWARE
 * DEFINITION: Logs HTTP request/response information to console
 * USAGE: 'dev' format provides concise colored output for development
 * WHY: Debugging and monitoring what requests are hitting the server
 * ANALOGY: A "visitor logbook" that records every person who enters:
 * - Time they arrived
 * - What they asked for
 * - How quickly they got an answer
 * - Whether they left satisfied
 * 
 * EXAMPLE LOG OUTPUT:
 * GET /api/digipin/pins 200 1.234 ms - 1234
 * (method, path, status, response time, response size)
 */
app.use(morgan('dev'));

// ==========================================
// API DOCUMENTATION ROUTE
// ==========================================

/**
 * SWAGGER DOCUMENTATION ENDPOINT
 * DEFINITION: Sets up a route that serves interactive API documentation
 * ROUTE: /api-docs
 * 
 * PROCESS:
 * 1. swaggerUi.serve - Serves the Swagger UI static files (CSS, JS, HTML)
 * 2. swaggerUi.setup(swaggerDocument) - Configures UI with API specifications
 * 
 * ANALOGY: Like setting up a help desk with a visual guide:
 * - swaggerUi.serve = providing the physical desk and computers
 * - swaggerUi.setup = providing the instruction manual at that desk
 * 
 * USAGE: Open browser → http://localhost:PORT/api-docs
 *        See all API endpoints with examples and try them interactively
 */
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ==========================================
// API ROUTES
// ==========================================

/**
 * DIGIPIN API ROUTES
 * DEFINITION: Routes for all DIGIPIN-specific functionality
 * ROUTE PREFIX: /api/digipin
 * 
 * ROUTING SYSTEM EXPLAINED:
 * - All routes in digipinRoutes will be prefixed with /api/digipin
 * - For example, if digipinRoutes defines GET /pins
 *   It becomes accessible at: GET /api/digipin/pins
 * 
 * ANALOGY: Like a postal code system:
 * - /api/digipin = the main office address
 * - Each specific route = a department within that office
 * - Requests go to main office, then get forwarded to correct department
 * 
 * USAGE: See ./routes/digipin.routes.js for all available endpoints
 */
app.use('/api/digipin', digipinRoutes);

// ==========================================
// EXPORT APPLICATION
// ==========================================

/**
 * MODULE EXPORT
 * DEFINITION: Exports the configured Express app for use in server.js
 * USAGE: server.js imports this app and starts listening for connections
 * ANALOGY: Packaging our configured "office setup" into a box
 * so the main server file can use it
 * 
 * FLOW:
 * server.js → requires app.js → gets this configured Express instance
 *          → calls app.listen(port) → server starts accepting requests
 */
module.exports = app;
